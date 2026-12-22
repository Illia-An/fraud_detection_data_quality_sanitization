import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import * as client from '../api/client';
import * as plannerCsv from '../components/planner/plannerCsv';
import { defaultPipelineConfig } from '../schemas/api';
import type { ProcessResponse } from '../schemas/api';
import type { PlanVersionResponse, SimulationResponse } from '../schemas/cumulativePlan';
import type { FivePercentPlan, PlanResponse } from '../schemas/plan';
import { usePlannerRuntimeStore } from '../store/plannerRuntimeStore';
import { usePlannerScenarioStore } from '../store/plannerScenarioStore';
import { useUiStore } from '../store/uiStore';
import { appTheme } from '../theme';
import { PlannerPage } from './PlannerPage';

vi.mock('../api/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../api/client')>();
  return {
    ...actual,
    fetchPlanVersions: vi.fn(async () => ({ items: [] })),
    fetchPlanVersion: vi.fn(),
  };
});

vi.mock('react-plotly.js', () => ({
  default: () => <div data-testid="mock-slope-plot" />,
}));

const sampleResult: ProcessResponse = {
  baseline_top_box_pct: 80,
  final_top_box_pct: 75,
  network_delta_pp: -5,
  steps: [],
  high_store_months: [],
  store_impact_series: [
    {
      store_id: 10,
      year: 2025,
      month: 12,
      period_label: '2025-12',
      actual_five_pct: 80,
      after_tier1_five_pct: 78,
      after_tier2_five_pct: 76,
      after_tier3_five_pct: 75,
      after_tier4_five_pct: 74,
      actual_volume: 100,
      final_volume: 90,
      rows_dropped: 10,
    },
    {
      store_id: 20,
      year: 2025,
      month: 12,
      period_label: '2025-12',
      actual_five_pct: 70,
      after_tier4_five_pct: 68,
      actual_volume: 80,
      final_volume: 70,
      rows_dropped: 10,
    },
  ],
  echo_config: defaultPipelineConfig,
  meta: {
    execution_time_ms: 1,
    peak_memory_mb: 1,
    rows_scanned: 10,
    period_start: '2025-01-01',
    period_end: null,
  },
};

const storeMixPlan: FivePercentPlan = {
  metric_id: 'five_percent',
  unit: '%',
  direction: 'higher_is_better',
  target: 75,
  current_chain: 71,
  required_change: 4,
  final_chain: 71,
  feasible: false,
  chain_trajectory: [{ year: 2025, month: 12, score: 71 }],
  projections: [
    { store_id: 10, months: [{ year: 2025, month: 12, score: 70 }] },
    { store_id: 20, months: [{ year: 2025, month: 12, score: 72 }] },
  ],
};

const sampleSimulation: SimulationResponse = {
  as_of: { year: 2025, month: 3 },
  planning_year: 2025,
  active_plan_version_id: null,
  network: {
    network_target: 75,
    network_mean_as_of: 62,
    projected_network_mean_eoy: 72,
    feasible: false,
    store_count: 1,
  },
  stores: [
    {
      store_id: 10,
      monthly_target: [
        { year: 2025, month: 3, score: 62 },
        { year: 2025, month: 4, score: 63 },
      ],
      cumulative_planned: [
        { year: 2025, month: 3, score: 61 },
        { year: 2025, month: 4, score: 61.5 },
      ],
      actual: [
        { year: 2025, month: 1, score: 60 },
        { year: 2025, month: 2, score: 61 },
        { year: 2025, month: 3, score: 62 },
      ],
      cumulative_actual: [
        { year: 2025, month: 1, score: 60 },
        { year: 2025, month: 2, score: 60.5 },
        { year: 2025, month: 3, score: 61 },
      ],
      simulation: [{ year: 2025, month: 4, score: 63 }],
      cumulative_actual_or_simulation: [
        { year: 2025, month: 1, score: 60 },
        { year: 2025, month: 2, score: 60.5 },
        { year: 2025, month: 3, score: 61 },
        { year: 2025, month: 4, score: 61.5 },
      ],
      implied_target: 75,
      gap_to_mean: 8,
      slope: 1,
      unreachable: false,
      suggested_implied_target: null,
      capped: false,
    },
  ],
  unreachable: [],
};

function TestLocation() {
  const { pathname } = useLocation();
  return <output data-testid="test-location">{pathname}</output>;
}

function renderPlanner({ showLocation = false }: { showLocation?: boolean } = {}) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <ThemeProvider theme={appTheme}>
        <MemoryRouter>
          <PlannerPage />
          {showLocation ? <TestLocation /> : null}
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>,
  );
}

describe('PlannerPage Phase A', () => {
  beforeEach(() => {
    useUiStore.setState({ processResult: null });
    usePlannerScenarioStore.getState().clearAll();
  });

  it('blocks Run when sanitization baseline is missing', () => {
    renderPlanner();
    expect(screen.getByTestId('planner-cleansed-slice-missing')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Run simulation/i })).toBeDisabled();
  });

  it('shows empty chart placeholders while waiting for a cleansed panel', () => {
    renderPlanner();

    const empty = within(screen.getByTestId('planner-analytics-empty'));
    const cumulative = empty.getByTestId('slope-cumulative-placeholder');
    const monthly = empty.getByTestId('slope-monthly-placeholder');
    expect(empty.getByText(/Waiting for cleansed baseline from Sanitization/i)).toBeVisible();
    expect(cumulative).toHaveTextContent('Cumulative path');
    expect(monthly).toHaveTextContent('Monthly levels');
    expect(cumulative).toHaveTextContent('Cleansed panel required for evaluation view.');
    expect(monthly).toHaveTextContent('Cleansed panel required for evaluation view.');
  });

  it('shows empty chart placeholders when the panel is ready but no plan exists', () => {
    useUiStore.setState({ processResult: sampleResult });
    renderPlanner();

    const empty = within(screen.getByTestId('planner-analytics-empty'));
    const cumulative = empty.getByTestId('slope-cumulative-placeholder');
    const monthly = empty.getByTestId('slope-monthly-placeholder');
    expect(empty.getByText(/Set levers and Run simulation/i)).toBeVisible();
    expect(cumulative).toHaveTextContent('Cumulative path');
    expect(monthly).toHaveTextContent('Monthly levels');
    expect(cumulative).toHaveTextContent('Run simulation to show the Slope hero charts.');
    expect(monthly).toHaveTextContent('Run simulation to show the Slope hero charts.');
  });

  it('shows chart placeholders for a draft without a simulation', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    vi.stubGlobal('fetch', fetchMock);
    try {
      usePlannerRuntimeStore.getState().clear();
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      const { unmount } = renderPlanner();
      const charts = within(screen.getByTestId('planner-analytics'));

      expect(charts.getByTestId('slope-cumulative-placeholder')).toHaveTextContent(
        'Cleansed panel required for evaluation view.',
      );
      expect(charts.getByTestId('slope-monthly-placeholder')).toHaveTextContent(
        'Cleansed panel required for evaluation view.',
      );

      act(() => {
        useUiStore.setState({ processResult: sampleResult });
      });
      expect(charts.getByTestId('slope-cumulative-placeholder')).toHaveTextContent(
        'Run simulation to show the Slope hero charts.',
      );
      expect(charts.getByTestId('slope-monthly-placeholder')).toHaveTextContent(
        'Run simulation to show the Slope hero charts.',
      );
      expect(fetchMock).not.toHaveBeenCalled();
      unmount();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('shows both chart panels for a draft with a simulation', async () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    vi.stubGlobal('fetch', fetchMock);
    try {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerRuntimeStore.getState().clear();
      usePlannerRuntimeStore.getState().setSlopeSimulation(sampleSimulation);
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      const { unmount } = renderPlanner();
      const charts = within(screen.getByTestId('planner-analytics'));

      expect(charts.getByTestId('slope-panel-cumulative')).toHaveTextContent('Cumulative path');
      expect(charts.getByTestId('slope-panel-monthly')).toHaveTextContent('Monthly levels');
      expect(charts.getByTestId('slope-cumulative-outcome')).toHaveTextContent('EOY plan 75.0%');
      expect(charts.queryByTestId('slope-cumulative-placeholder')).not.toBeInTheDocument();
      expect(charts.queryByTestId('slope-monthly-placeholder')).not.toBeInTheDocument();
      await waitFor(() => {
        expect(charts.getAllByTestId('mock-slope-plot')).toHaveLength(2);
      });
      expect(fetchMock).not.toHaveBeenCalled();
      unmount();
    } finally {
      usePlannerRuntimeStore.getState().clear();
      vi.unstubAllGlobals();
    }
  });

  it('keeps the active answer, context, KPIs and store action in the planner summary', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    vi.stubGlobal('fetch', fetchMock);
    try {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerRuntimeStore.getState().clear();
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();

      fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));

      const summary = within(screen.getByRole('region', { name: 'Planner context' }));
      const elements = [
        summary.getByTestId('planner-active-answer'),
        summary.getByTestId('planner-context-strip'),
        summary.getByTestId('planner-kpi-strip'),
        summary.getByTestId('planner-inspect-store'),
      ];
      expect(summary.getByTestId('planner-undo-answer')).toBeVisible();
      elements.forEach((element) => expect(element).toBeVisible());
      for (let index = 0; index < elements.length - 1; index += 1) {
        expect(
          elements[index].compareDocumentPosition(elements[index + 1]) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      }
      expect(fetchMock).not.toHaveBeenCalled();
    } finally {
      cleanup();
      usePlannerRuntimeStore.getState().clear();
      vi.unstubAllGlobals();
    }
  });

  describe('running a plan', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
      }
    });

    it('sends the committed goal, then applies the result and runs simulation', async () => {
      let resolvePlan!: (response: PlanResponse) => void;
      const plan = vi.spyOn(client, 'postPlan').mockReturnValue(
        new Promise<PlanResponse>((resolve) => {
          resolvePlan = resolve;
        }),
      );
      const simulate = vi.spyOn(client, 'postSimulation').mockResolvedValue(sampleSimulation);
      const nextPlan = { ...storeMixPlan, target: 80.6, final_chain: 75 };
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();
      const target = screen.getByLabelText('Target (%)');
      fireEvent.change(target, { target: { value: '80.55' } });
      const run = screen.getByRole('button', { name: /Run simulation/i });

      fireEvent.click(run);

      await waitFor(() => {
        expect(plan).toHaveBeenCalledOnce();
        expect(run).toBeDisabled();
      });
      expect(run).toHaveTextContent('Running...');
      expect(plan.mock.calls[0]?.[0]).toEqual(
        expect.objectContaining({
          reference_year: 2025,
          reference_month: 12,
          horizon: 12,
          target: 80.6,
          baseline_rows: [
            { store_id: 10, five_percent: 74 },
            { store_id: 20, five_percent: 68 },
          ],
          history_rows: [
            { store_id: 10, year: 2025, month: 12, five_percent: 74 },
            { store_id: 20, year: 2025, month: 12, five_percent: 68 },
          ],
        }),
      );
      expect(simulate).not.toHaveBeenCalled();
      fireEvent.click(run);
      expect(plan).toHaveBeenCalledOnce();
      fireEvent.change(target, { target: { value: '82' } });

      await act(async () => {
        resolvePlan({ metrics: { five_percent: nextPlan } });
      });

      await waitFor(() => {
        expect(simulate).toHaveBeenCalledOnce();
        expect(screen.getByTestId('planner-active-answer')).toHaveTextContent('Manual run');
      });
      expect(simulate.mock.calls[0]?.[0]).toEqual(
        expect.objectContaining({
          network_target: 80.6,
          as_of: { year: 2025, month: 12 },
        }),
      );
      expect(usePlannerScenarioStore.getState().draftPlan).toEqual(nextPlan);
      fireEvent.click(screen.getByTestId('planner-undo-answer'));
      expect(usePlannerScenarioStore.getState().draftPlan).toEqual(storeMixPlan);
    });

    it('shows a failure, restores the prior parameters and does not run simulation', async () => {
      let rejectPlan!: (reason?: unknown) => void;
      const plan = vi.spyOn(client, 'postPlan').mockReturnValue(
        new Promise<PlanResponse>((_resolve, reject) => {
          rejectPlan = reject;
        }),
      );
      const simulate = vi.spyOn(client, 'postSimulation').mockResolvedValue(sampleSimulation);
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();
      fireEvent.click(screen.getByRole('button', { name: /Advanced controls/i }));
      const improveLimit = screen.getByLabelText(/Max monthly improve/i);
      fireEvent.change(improveLimit, { target: { value: '2' } });

      fireEvent.click(screen.getByRole('button', { name: /Run simulation/i }));
      await waitFor(() => expect(plan).toHaveBeenCalledOnce());
      fireEvent.change(improveLimit, { target: { value: '3' } });
      await act(async () => {
        rejectPlan(new Error('Synthetic plan failure'));
      });

      expect(await screen.findByText('Synthetic plan failure')).toBeVisible();
      expect(improveLimit).toHaveValue(2);
      expect(usePlannerScenarioStore.getState().draftPlan).toEqual(storeMixPlan);
      expect(screen.queryByTestId('planner-undo-answer')).not.toBeInTheDocument();
      expect(simulate).not.toHaveBeenCalled();
    });
  });

  describe('reference month', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.unstubAllGlobals();
      }
    });

    it('changes the reference month and clears the previous plan context', async () => {
      const twoMonthResult: ProcessResponse = {
        ...sampleResult,
        store_impact_series: [
          ...sampleResult.store_impact_series.map((point) => ({
            ...point,
            month: 11,
            period_label: '2025-11',
            after_tier4_five_pct: point.store_id === 10 ? 60 : 62,
          })),
          ...sampleResult.store_impact_series,
        ],
      };
      useUiStore.setState({ processResult: twoMonthResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();
      fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));
      expect(screen.getByTestId('planner-active-answer')).toBeInTheDocument();
      expect(screen.getByTestId('planner-undo-answer')).toBeInTheDocument();

      act(() => {
        usePlannerScenarioStore.getState().selectStore(10);
        usePlannerScenarioStore.getState().setActivePlanVersionId('synthetic-version');
        usePlannerRuntimeStore.getState().setSlopeSimulation(sampleSimulation);
      });
      fireEvent.click(screen.getByRole('button', { name: /Advanced controls/i }));
      const improveLimit = screen.getByLabelText(/Max monthly improve/i);
      fireEvent.change(improveLimit, { target: { value: '2' } });
      const reference = screen.getByTestId('planner-reference-month-advanced');
      expect(reference).toHaveTextContent('2025-12');

      fireEvent.mouseDown(within(reference).getByRole('combobox'));
      fireEvent.click(screen.getByRole('option', { name: '2025-11' }));

      await waitFor(() => {
        expect(reference).toHaveTextContent('2025-11');
        expect(screen.getByTestId('planner-current-chain')).toHaveTextContent('61.00%');
      });
      expect(improveLimit).toHaveValue(2);
      expect(usePlannerScenarioStore.getState().draftPlan).toBeNull();
      expect(usePlannerScenarioStore.getState().approvedPlan).toBeNull();
      expect(usePlannerScenarioStore.getState().selectedStoreId).toBeNull();
      expect(usePlannerScenarioStore.getState().activePlanVersionId).toBeNull();
      expect(usePlannerRuntimeStore.getState().slopeSimulation).toBeNull();
      expect(screen.queryByTestId('planner-active-answer')).not.toBeInTheDocument();
      expect(screen.queryByTestId('planner-undo-answer')).not.toBeInTheDocument();
      expect(screen.getByTestId('planner-analytics-empty')).toBeInTheDocument();
    });
  });

  describe('goal and planning year', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.unstubAllGlobals();
      }
    });

    it('enables the goal controls with a panel and commits the target on blur', () => {
      renderPlanner();
      const target = screen.getByLabelText('Target (%)');
      const year = within(screen.getByTestId('planner-planning-year-select')).getByRole('combobox');
      expect(target).toBeDisabled();
      expect(year).toHaveAttribute('aria-disabled', 'true');

      act(() => {
        useUiStore.setState({ processResult: sampleResult });
      });

      expect(target).toBeEnabled();
      expect(year).not.toHaveAttribute('aria-disabled', 'true');
      fireEvent.change(target, { target: { value: '80.55' } });
      expect(target).toHaveValue('80.55');
      fireEvent.change(target, { target: { value: '80x' } });
      expect(target).toHaveValue('80.55');
      fireEvent.blur(target);
      expect(target).toHaveValue('80.6');
    });

    it('clears the draft and simulation when the planning year changes', async () => {
      const twoYearResult: ProcessResponse = {
        ...sampleResult,
        store_impact_series: [
          ...sampleResult.store_impact_series.map((point) => ({
            ...point,
            year: 2024,
            period_label: '2024-12',
            after_tier4_five_pct: point.store_id === 10 ? 60 : 62,
          })),
          ...sampleResult.store_impact_series,
        ],
        meta: { ...sampleResult.meta, period_start: '2024-01-01' },
      };
      useUiStore.setState({ processResult: twoYearResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerScenarioStore.getState().setActivePlanVersionId('synthetic-version');
      usePlannerRuntimeStore.getState().setSlopeSimulation(sampleSimulation);
      renderPlanner();
      const yearSelect = screen.getByTestId('planner-planning-year-select');
      const nextYear = yearSelect.textContent?.includes('2024') ? '2025' : '2024';
      expect(usePlannerScenarioStore.getState().draftPlan).not.toBeNull();
      expect(usePlannerRuntimeStore.getState().slopeSimulation).not.toBeNull();

      fireEvent.mouseDown(within(yearSelect).getByRole('combobox'));
      fireEvent.click(screen.getByRole('option', { name: nextYear }));

      await waitFor(() => {
        expect(yearSelect).toHaveTextContent(nextYear);
        expect(screen.getByTestId('planner-current-chain')).toHaveTextContent(
          nextYear === '2024' ? '61.00%' : '71.00%',
        );
      });
      expect(usePlannerScenarioStore.getState().draftPlan).toBeNull();
      expect(usePlannerScenarioStore.getState().activePlanVersionId).toBeNull();
      expect(usePlannerRuntimeStore.getState().slopeSimulation).toBeNull();
      expect(screen.getByTestId('planner-analytics-empty')).toBeInTheDocument();
    });
  });

  describe('cleansed panel notifications', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
      }
    });

    it('shows both refresh messages without a draft and closes them independently', () => {
      const simulate = vi.spyOn(client, 'postSimulation');
      useUiStore.setState({ processResult: sampleResult });
      renderPlanner();

      fireEvent.click(screen.getByTestId('planner-cleansed-refresh'));
      expect(screen.getByTestId('planner-cleansed-refreshed')).toHaveTextContent(
        'Cleansed panel adopted.',
      );
      expect(screen.getByTestId('planner-resim-need-run')).toHaveTextContent(
        'Run a plan simulation first',
      );
      fireEvent.click(
        within(screen.getByTestId('planner-resim-need-run')).getByRole('button', { name: /close/i }),
      );
      expect(screen.queryByTestId('planner-resim-need-run')).not.toBeInTheDocument();
      expect(screen.getByTestId('planner-cleansed-refreshed')).toBeVisible();

      fireEvent.click(screen.getByTestId('planner-cleansed-refresh'));
      fireEvent.click(
        within(screen.getByTestId('planner-cleansed-refreshed')).getByRole('button', {
          name: /close/i,
        }),
      );
      expect(screen.queryByTestId('planner-cleansed-refreshed')).not.toBeInTheDocument();
      expect(screen.getByTestId('planner-resim-need-run')).toBeVisible();
      expect(simulate).not.toHaveBeenCalled();
    });

    it('refreshes a changed panel and re-simulates when a draft exists', async () => {
      const simulate = vi.spyOn(client, 'postSimulation').mockResolvedValue(sampleSimulation);
      const advanced: ProcessResponse = {
        ...sampleResult,
        store_impact_series: [
          ...sampleResult.store_impact_series,
          {
            ...sampleResult.store_impact_series[0],
            month: 11,
            period_label: '2025-11',
            after_tier4_five_pct: 70,
          },
        ],
      };
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerScenarioStore.getState().setActivePlanVersionId('synthetic-version');
      usePlannerRuntimeStore.getState().setImpliedAdjustments([
        { store_id: 10, new_implied_target: 80 },
      ]);
      renderPlanner();

      act(() => {
        useUiStore.setState({ processResult: advanced });
      });
      expect(screen.getByTestId('planner-cleansed-slice-stale')).toBeVisible();
      fireEvent.click(screen.getByTestId('planner-cleansed-refresh'));

      expect(await screen.findByTestId('planner-resim-ok')).toBeVisible();
      expect(screen.queryByTestId('planner-cleansed-slice-stale')).not.toBeInTheDocument();
      expect(screen.queryByTestId('planner-resim-need-run')).not.toBeInTheDocument();
      expect(simulate).toHaveBeenCalledOnce();
      expect(simulate.mock.calls[0]?.[0]).toEqual(
        expect.objectContaining({
          active_plan_version_id: 'synthetic-version',
          facts: expect.arrayContaining([
            { store_id: 10, year: 2025, month: 11, five_percent: 70 },
          ]),
        }),
      );
      expect(usePlannerRuntimeStore.getState().impliedAdjustments).toEqual([]);
      expect(usePlannerRuntimeStore.getState().slopeSimulation).toEqual(sampleSimulation);
      expect(usePlannerScenarioStore.getState().draftPlan).toEqual(storeMixPlan);
    });

    it('shows and closes the success message after re-simulation', async () => {
      const simulate = vi.spyOn(client, 'postSimulation').mockResolvedValue(sampleSimulation);
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();

      fireEvent.click(screen.getByTestId('planner-resimulate'));

      const notice = await screen.findByTestId('planner-resim-ok');
      expect(notice).toHaveTextContent('Slope simulation updated from the latest cleansed facts.');
      expect(simulate).toHaveBeenCalledOnce();
      expect(screen.queryByTestId('planner-resim-failed')).not.toBeInTheDocument();
      fireEvent.click(within(notice).getByRole('button', { name: /close/i }));
      expect(screen.queryByTestId('planner-resim-ok')).not.toBeInTheDocument();
    });

    it('shows and closes the error message when re-simulation fails', async () => {
      const simulate = vi
        .spyOn(client, 'postSimulation')
        .mockRejectedValue(new Error('Synthetic simulation failure'));
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();

      fireEvent.click(screen.getByTestId('planner-resimulate'));

      const notice = await screen.findByTestId('planner-resim-failed');
      expect(notice).toHaveTextContent('Could not re-simulate Slope.');
      expect(simulate).toHaveBeenCalledOnce();
      expect(screen.queryByTestId('planner-resim-ok')).not.toBeInTheDocument();
      fireEvent.click(within(notice).getByRole('button', { name: /close/i }));
      expect(screen.queryByTestId('planner-resim-failed')).not.toBeInTheDocument();
    });
  });

  describe('saving and reverting a plan', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    const savedVersion: PlanVersionResponse = {
      meta: {
        id: 'test-version-1',
        created_at: '2025-12-01T00:00:00Z',
        label: 'synthetic',
        metric_id: 'five_percent',
        direction: 'higher_better',
        solver: 'cumulative_slope',
        network_target: 75,
        as_of: { year: 2025, month: 12 },
        planning_year: 2025,
        cumulative_start: { year: 2025, month: 1 },
        network_mean_at_save: 71,
        params: {
          history_cap_mode: 'max_mom',
          plateau_ahead_pp: 2,
          mild_rate: 0.5,
          boost_gain: 0.15,
          min_history_cap: 0.25,
          floor: 0,
          ceiling: 100,
        },
      },
      stores: [],
      network_monthly_target: [],
      network_cumulative_planned: [],
    };

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
      }
    });

    it('enables saving only with a draft and cleansed panel, and reverting only for a changed draft', () => {
      renderPlanner();
      expect(screen.getByTestId('planner-save-plan')).toBeDisabled();
      expect(screen.getByTestId('planner-revert-draft')).toBeDisabled();

      act(() => {
        usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      });
      expect(screen.getByTestId('planner-save-plan')).toBeDisabled();
      expect(screen.getByTestId('planner-revert-draft')).toBeDisabled();

      act(() => {
        useUiStore.setState({ processResult: sampleResult });
      });
      expect(screen.getByTestId('planner-save-plan')).toBeEnabled();

      act(() => {
        usePlannerScenarioStore.getState().patchDraftPlan({ ...storeMixPlan, final_chain: 73 });
      });
      expect(screen.getByTestId('planner-revert-draft')).toBeEnabled();
    });

    it('saves once, accepts the draft and refreshes the simulation after success', async () => {
      let resolveSave!: (version: PlanVersionResponse) => void;
      const save = vi.spyOn(client, 'postPlanVersion').mockReturnValue(
        new Promise<PlanVersionResponse>((resolve) => {
          resolveSave = resolve;
        }),
      );
      const simulate = vi.spyOn(client, 'postSimulation').mockResolvedValue(sampleSimulation);
      const changedPlan = { ...storeMixPlan, final_chain: 73 };
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerScenarioStore.getState().patchDraftPlan(changedPlan);
      renderPlanner();
      const button = screen.getByTestId('planner-save-plan');

      fireEvent.click(button);
      await waitFor(() => {
        expect(save).toHaveBeenCalledOnce();
        expect(button).toBeDisabled();
      });
      expect(within(button).getByRole('progressbar')).toBeInTheDocument();
      expect(simulate).not.toHaveBeenCalled();
      fireEvent.click(button);
      expect(save).toHaveBeenCalledOnce();

      await act(async () => {
        resolveSave(savedVersion);
      });

      await waitFor(() => {
        expect(screen.getByText(/Plan version saved/)).toBeVisible();
        expect(simulate).toHaveBeenCalledOnce();
      });
      expect(simulate.mock.calls[0]?.[0]).toEqual(
        expect.objectContaining({ active_plan_version_id: 'test-version-1' }),
      );
      expect(usePlannerScenarioStore.getState().activePlanVersionId).toBe('test-version-1');
      expect(usePlannerScenarioStore.getState().approvedPlan).toEqual(changedPlan);
      expect(usePlannerScenarioStore.getState().isDirty).toBe(false);
    });

    it('shows a save error without accepting the draft or refreshing the simulation', async () => {
      vi.spyOn(client, 'postPlanVersion').mockRejectedValue(new Error('Synthetic save failure'));
      const simulate = vi.spyOn(client, 'postSimulation').mockResolvedValue(sampleSimulation);
      const changedPlan = { ...storeMixPlan, final_chain: 73 };
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerScenarioStore.getState().patchDraftPlan(changedPlan);
      renderPlanner();

      fireEvent.click(screen.getByTestId('planner-save-plan'));

      expect(await screen.findByText('Could not save the plan version.')).toBeVisible();
      expect(screen.getByTestId('planner-save-plan')).toBeEnabled();
      expect(usePlannerScenarioStore.getState().approvedPlan).toEqual(storeMixPlan);
      expect(usePlannerScenarioStore.getState().isDirty).toBe(true);
      expect(simulate).not.toHaveBeenCalled();
    });

    it('reverts the draft and clears the active answer and undo action', () => {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerScenarioStore.getState().selectStore(10);
      renderPlanner();
      expect(screen.getByTestId('planner-revert-draft')).toBeDisabled();
      fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));
      expect(screen.getByTestId('planner-active-answer')).toBeInTheDocument();
      expect(screen.getByTestId('planner-undo-answer')).toBeInTheDocument();

      fireEvent.click(screen.getByTestId('planner-revert-draft'));

      expect(usePlannerScenarioStore.getState().draftPlan).toEqual(storeMixPlan);
      expect(usePlannerScenarioStore.getState().selectedStoreId).toBeNull();
      expect(usePlannerScenarioStore.getState().isDirty).toBe(false);
      expect(screen.getByTestId('planner-revert-draft')).toBeDisabled();
      expect(screen.queryByTestId('planner-active-answer')).not.toBeInTheDocument();
      expect(screen.queryByTestId('planner-undo-answer')).not.toBeInTheDocument();
    });
  });

  describe('plan export', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
      }
    });

    it('enables CSV for a draft and Excel only when a cleansed panel is available', () => {
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();
      const exportControls = within(screen.getByTestId('planner-export-disclosure'));
      const disclosure = exportControls.getByRole('button', { name: /Export & download/i });

      expect(disclosure).toHaveAttribute('aria-expanded', 'false');
      fireEvent.click(disclosure);
      expect(disclosure).toHaveAttribute('aria-expanded', 'true');
      expect(exportControls.getByRole('button', { name: /Export CSV/i })).toBeEnabled();
      expect(exportControls.getByRole('button', { name: /Export Excel/i })).toBeDisabled();

      act(() => {
        useUiStore.setState({ processResult: sampleResult });
      });

      expect(exportControls.getByRole('button', { name: /Export Excel/i })).toBeEnabled();
    });

    it('downloads the draft as CSV and accepts it as the approved plan', () => {
      const download = vi
        .spyOn(plannerCsv, 'downloadPlanProjectionCsv')
        .mockImplementation(() => undefined);
      const changedPlan = { ...storeMixPlan, final_chain: 73 };
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerScenarioStore.getState().patchDraftPlan(changedPlan);
      renderPlanner();
      fireEvent.click(screen.getByRole('button', { name: /Export & download/i }));

      fireEvent.click(screen.getByRole('button', { name: /Export CSV/i }));

      expect(download).toHaveBeenCalledOnce();
      expect(download).toHaveBeenCalledWith(changedPlan, 'plan_five_percent_projections.csv');
      expect(usePlannerScenarioStore.getState().approvedPlan).toEqual(changedPlan);
      expect(usePlannerScenarioStore.getState().isDirty).toBe(false);
    });

    it('disables Excel while exporting and shows an error when the request fails', async () => {
      let rejectExport!: (reason?: unknown) => void;
      const request = vi.spyOn(client, 'postExcelReport').mockImplementation(
        () =>
          new Promise<Blob>((_resolve, reject) => {
            rejectExport = reject;
          }),
      );
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      renderPlanner();
      const exportControls = within(screen.getByTestId('planner-export-disclosure'));
      fireEvent.click(exportControls.getByRole('button', { name: /Export & download/i }));
      const excelButton = exportControls.getByRole('button', { name: /Export Excel/i });

      fireEvent.click(excelButton);
      expect(request).toHaveBeenCalledOnce();
      expect(excelButton).toBeDisabled();
      expect(within(excelButton).getByRole('progressbar')).toBeInTheDocument();

      await act(async () => {
        rejectExport(new Error('Synthetic export failure'));
      });

      expect(screen.getByText('Could not export the Excel report.')).toBeVisible();
      expect(excelButton).toBeEnabled();
    });
  });

  describe('risk monitoring period', () => {
    it('updates the displayed monitoring period when another year and month are selected', () => {
      const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
      vi.stubGlobal('fetch', fetchMock);
      try {
        usePlannerRuntimeStore.getState().clear();
        useUiStore.setState({ processResult: sampleResult });
        usePlannerScenarioStore.getState().setDraftFromRun({
          ...storeMixPlan,
          chain_trajectory: [
            { year: 2024, month: 11, score: 70 },
            { year: 2025, month: 12, score: 71 },
          ],
        });
        const { unmount } = renderPlanner();
        const riskSection = within(screen.getByTestId('planner-screen-atrisk'));
        const periodSelect = riskSection.getByRole('combobox', { name: /as of/i });
        expect(periodSelect).toHaveTextContent('2025-12');

        fireEvent.mouseDown(periodSelect);
        fireEvent.click(screen.getByRole('option', { name: '2024-11' }));

        expect(periodSelect).toHaveTextContent('2024-11');
        expect(riskSection.getByTestId('atrisk-no-facts-as-of-banner')).toHaveTextContent(
          'No cleansed facts for 2024-11',
        );
        expect(fetchMock).not.toHaveBeenCalled();
        unmount();
      } finally {
        cleanup();
        usePlannerRuntimeStore.getState().clear();
        vi.unstubAllGlobals();
      }
    });
  });

  describe('store inspection', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    const unreachable = [
      {
        store_id: 10,
        implied_target: 90,
        suggested_implied_target: 80,
        reason: 'Synthetic test case',
        network_impact_pp: 1,
      },
    ];
    const simulation: SimulationResponse = {
      ...sampleSimulation,
      as_of: { year: 2025, month: 12 },
      network: { ...sampleSimulation.network, store_count: 2 },
      stores: [
        {
          ...sampleSimulation.stores[0],
          store_id: 10,
          monthly_target: [{ year: 2025, month: 12, score: 70 }],
        },
        {
          ...sampleSimulation.stores[0],
          store_id: 20,
          monthly_target: [{ year: 2025, month: 12, score: 72 }],
        },
      ],
      unreachable,
    };

    beforeEach(() => {
      fetchMock.mockClear();
      vi.stubGlobal('fetch', fetchMock);
      usePlannerRuntimeStore.getState().clear();
    });

    afterEach(() => {
      cleanup();
      try {
        expect(fetchMock).not.toHaveBeenCalled();
      } finally {
        usePlannerRuntimeStore.getState().clear();
        vi.unstubAllGlobals();
      }
    });

    it('disables the button when the draft has no stores, even with an unreachable store', () => {
      usePlannerScenarioStore.getState().setDraftFromRun({ ...storeMixPlan, projections: [] });
      usePlannerRuntimeStore.getState().setSlopeSimulation(simulation);
      renderPlanner({ showLocation: true });

      expect(screen.getByTestId('planner-inspect-store')).toBeDisabled();
      expect(screen.getByTestId('test-location')).toHaveTextContent('/');
    });

    it('opens the first planned store and saves the selected monthly improvement limit', () => {
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerRuntimeStore.getState().setMaxMonthlyImprove(-1);
      renderPlanner({ showLocation: true });
      fireEvent.click(screen.getByRole('button', { name: /Advanced controls/i }));
      fireEvent.change(screen.getByLabelText(/Max monthly improve/i), {
        target: { value: '2' },
      });

      fireEvent.click(screen.getByTestId('planner-inspect-store'));

      expect(screen.getByTestId('test-location')).toHaveTextContent('/planner/store/10');
      expect(usePlannerRuntimeStore.getState().maxMonthlyImprove).toBe(2);
    });

    it('prefers the first unreachable store to the first planned store when monitoring is absent', () => {
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerRuntimeStore.getState().setSlopeSimulation({
        ...simulation,
        unreachable: [{ ...unreachable[0], store_id: 20 }],
      });
      renderPlanner({ showLocation: true });

      fireEvent.click(screen.getByTestId('planner-inspect-store'));

      expect(screen.getByTestId('test-location')).toHaveTextContent('/planner/store/20');
    });

    it('prefers a behind-plan store to an unreachable store', () => {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerRuntimeStore.getState().setSlopeSimulation(simulation);
      renderPlanner({ showLocation: true });

      fireEvent.click(screen.getByTestId('planner-inspect-store'));

      expect(screen.getByTestId('test-location')).toHaveTextContent('/planner/store/20');
    });

    it('scrolls to the risks section and opens the first unreachable store', () => {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      usePlannerRuntimeStore.getState().setSlopeSimulation(simulation);
      renderPlanner({ showLocation: true });
      const scrollIntoView = vi.fn();
      Object.defineProperty(screen.getByTestId('planner-screen-atrisk'), 'scrollIntoView', {
        value: scrollIntoView,
        configurable: true,
      });

      fireEvent.click(screen.getByTestId('planner-unreachable-chip'));

      expect(scrollIntoView).toHaveBeenCalledWith({ block: 'start', behavior: 'smooth' });
      expect(screen.getByTestId('test-location')).toHaveTextContent('/planner/store/10');
    });
  });

  it('shows and dismisses the store mix notification without closing on clickaway', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    vi.stubGlobal('fetch', fetchMock);
    vi.useFakeTimers();

    try {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerRuntimeStore.getState().clear();
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      const { unmount } = renderPlanner();

      fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));
      expect(screen.getByTestId('planner-action-note')).toHaveTextContent('Adjustment ready');
      act(() => {
        vi.advanceTimersByTime(0);
      });

      fireEvent.click(document.body);
      expect(screen.getByTestId('planner-action-note')).toBeVisible();
      fireEvent.click(within(screen.getByTestId('planner-action-note')).getByRole('button', {
        name: /close/i,
      }));
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.queryByTestId('planner-action-note')).not.toBeInTheDocument();

      fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));
      expect(screen.getByTestId('planner-action-note')).toBeVisible();
      act(() => {
        vi.advanceTimersByTime(11999);
      });
      expect(screen.getByTestId('planner-action-note')).toBeVisible();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(screen.queryByTestId('planner-action-note')).not.toBeInTheDocument();
      expect(fetchMock).not.toHaveBeenCalled();
      unmount();
    } finally {
      vi.useRealTimers();
      vi.unstubAllGlobals();
    }
  });

  it('restores the previous plan and removes the active answer after undoing store mix', () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Unexpected network request')));
    vi.stubGlobal('fetch', fetchMock);

    try {
      useUiStore.setState({ processResult: sampleResult });
      usePlannerRuntimeStore.getState().clear();
      usePlannerScenarioStore.getState().setDraftFromRun(storeMixPlan);
      const { unmount } = renderPlanner();

      expect(screen.queryByTestId('planner-active-answer')).not.toBeInTheDocument();
      expect(screen.queryByTestId('planner-undo-answer')).not.toBeInTheDocument();
      fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));

      expect(screen.getByTestId('planner-active-answer')).toHaveTextContent('Active answer: Lift behind');
      expect(usePlannerScenarioStore.getState().draftPlan).not.toEqual(storeMixPlan);

      fireEvent.click(screen.getByTestId('planner-undo-answer'));
      expect(screen.queryByTestId('planner-active-answer')).not.toBeInTheDocument();
      expect(screen.queryByTestId('planner-undo-answer')).not.toBeInTheDocument();
      expect(usePlannerScenarioStore.getState().draftPlan).toEqual(storeMixPlan);
      expect(screen.queryByText(/Adjustment ready/i)).not.toBeInTheDocument();
      expect(fetchMock).not.toHaveBeenCalled();
      unmount();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('shows parameters and enables Run when panel has reference stores', async () => {
    useUiStore.setState({ processResult: sampleResult });
    renderPlanner();
    expect(screen.getByRole('button', { name: /Run simulation/i })).toBeEnabled();
    expect(screen.getByTestId('planner-cleansed-slice-bar')).toBeInTheDocument();
    expect(screen.getByTestId('planner-cleansed-adopted-at')).toBeInTheDocument();
    expect(screen.getByTestId('planner-cleansed-refresh')).toBeInTheDocument();
    expect(screen.getByLabelText(/Target/i)).toBeInTheDocument();
    expect(screen.getByTestId('planner-planning-year-select')).toBeInTheDocument();
    expect(screen.getByTestId('planner-reference-month-advanced')).not.toBeVisible();
    expect(screen.getByTestId('planner-horizon-advanced')).not.toBeVisible();
    fireEvent.click(
      within(screen.getByTestId('planner-advanced-controls')).getByRole('button', {
        name: /Advanced controls/i,
      }),
    );
    expect(screen.getByTestId('planner-reference-month-advanced')).toBeVisible();
    expect(screen.getByTestId('planner-horizon-advanced')).toBeVisible();
    expect(screen.getByTestId('planner-allocation-mode')).toBeInTheDocument();
    const exportControls = within(screen.getByTestId('planner-export-disclosure'));
    fireEvent.click(exportControls.getByRole('button', { name: /Export & download/i }));
    expect(exportControls.getByRole('button', { name: /Export CSV/i })).toBeDisabled();
    expect(exportControls.getByRole('button', { name: /Export Excel/i })).toBeDisabled();
    expect(screen.getByTestId('planner-versions-disclosure')).toBeInTheDocument();
    fireEvent.click(
      within(screen.getByTestId('planner-versions-disclosure')).getByRole('button', {
        name: /Plan versions/i,
      }),
    );
    await waitFor(() => {
      expect(screen.getByTestId('planner-versions-empty')).toBeInTheDocument();
    });
    expect(screen.getByText(/Set levers and Run simulation/i)).toBeInTheDocument();
  });

  it('marks cleansed slice stale when processResult advances and Refresh adopts it', async () => {
    useUiStore.setState({ processResult: sampleResult });
    renderPlanner();
    expect(screen.getByTestId('planner-cleansed-slice-bar')).toBeInTheDocument();
    expect(screen.queryByTestId('planner-cleansed-slice-stale')).not.toBeInTheDocument();

    const advanced: ProcessResponse = {
      ...sampleResult,
      store_impact_series: [
        ...sampleResult.store_impact_series,
        {
          store_id: 10,
          year: 2026,
          month: 1,
          period_label: '2026-01',
          actual_five_pct: 81,
          after_tier4_five_pct: 75,
          actual_volume: 100,
          final_volume: 90,
          rows_dropped: 5,
        },
      ],
      meta: {
        ...sampleResult.meta,
        period_end: '2026-01-01',
      },
    };
    act(() => {
      useUiStore.setState({ processResult: advanced });
    });
    await waitFor(() => {
      expect(screen.getByTestId('planner-cleansed-slice-stale')).toBeInTheDocument();
    });
    fireEvent.click(screen.getByTestId('planner-cleansed-refresh'));
    await waitFor(() => {
      expect(screen.queryByTestId('planner-cleansed-slice-stale')).not.toBeInTheDocument();
      // Without a prior Run / draft, Refresh adopts the panel and asks to Run first.
      expect(screen.getByTestId('planner-resim-need-run')).toBeInTheDocument();
    });
    expect(screen.getByTestId('planner-resimulate')).toBeDisabled();
  });

  it('falls back to latest panel month when preferred 2025-12 is absent', async () => {
    const withoutPreferred: ProcessResponse = {
      ...sampleResult,
      store_impact_series: sampleResult.store_impact_series.map((point) => ({
        ...point,
        year: 2026,
        month: point.store_id === 10 ? 1 : 2,
        period_label: point.store_id === 10 ? '2026-01' : '2026-02',
      })),
    };
    useUiStore.setState({ processResult: withoutPreferred });
    renderPlanner();
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Run simulation/i })).toBeEnabled();
    });
    // Planning year defaults to latest year in the panel (2026).
    expect(screen.getByTestId('planner-planning-year-select')).toHaveTextContent('2026');
  });
});

describe('PlannerPage controls rail', () => {
  beforeEach(() => {
    useUiStore.setState({ processResult: sampleResult });
    usePlannerScenarioStore.getState().clearAll();
  });

  it('keeps advanced allocator options collapsed until expanded', () => {
    renderPlanner();
    const advanced = screen.getByRole('button', { name: /Advanced controls/i });
    expect(advanced).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(advanced);
    expect(screen.getByRole('button', { name: /Advanced controls/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByLabelText(/Max monthly improve/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Lift priority power/i)).toBeInTheDocument();
  });

  it('shows compact Current at reference month without duplicating canvas KPI chrome', () => {
    renderPlanner();
    expect(screen.getByTestId('planner-current-chain')).toHaveTextContent(/Current:/);
    expect(screen.getByTestId('planner-current-chain')).toHaveTextContent('71.00%');
    expect(
      screen.queryByText(/Equal mean of cleansed store scores at the reference month/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Stores at reference/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/last fact 2025-12/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/Target/i)).toBeInTheDocument();
  });

  it('collapses and expands the controls rail without unmounting controls', () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderPlanner();

    const rail = screen.getByTestId('controls-rail');
    expect(rail).toHaveAttribute('data-collapsed', 'false');
    expect(screen.getByTestId('allocation-levers')).toBeInTheDocument();
    expect(screen.getByText(/Plan controls/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Collapse controls' }));

    expect(rail).toHaveAttribute('data-collapsed', 'true');
    expect(screen.getByRole('button', { name: 'Expand controls' })).toBeInTheDocument();
    // Keep-mounted: form stays in the tree (hidden via CSS on md).
    expect(screen.getByTestId('allocation-levers')).toBeInTheDocument();
    expect(screen.queryByTestId('collapsed-run')).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(250);
    });
    expect(screen.getByTestId('collapsed-run')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Expand controls' }));

    expect(rail).toHaveAttribute('data-collapsed', 'false');
    expect(screen.getByTestId('allocation-levers')).toBeInTheDocument();
    expect(screen.queryByTestId('collapsed-run')).not.toBeInTheDocument();

    vi.useRealTimers();
  });

  it('preserves the monthly improvement value when advanced controls are reopened', () => {
    renderPlanner();

    const advanced = screen.getByRole('button', { name: /Advanced controls/i });
    fireEvent.click(advanced);

    const input = screen.getByLabelText(/Max monthly improve/i);
    fireEvent.change(input, { target: { value: '2' } });
    expect(input).toHaveValue(2);

    fireEvent.click(advanced);
    fireEvent.click(advanced);

    expect(screen.getByLabelText(/Max monthly improve/i)).toHaveValue(2);
  });
});
