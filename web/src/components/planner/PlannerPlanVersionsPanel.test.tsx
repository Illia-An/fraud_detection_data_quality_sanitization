import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi, type Mock } from 'vitest';
import type { ComponentProps } from 'react';

import * as client from '../../api/client';
import { appTheme } from '../../theme';
import { PlannerPlanVersionsPanel } from './PlannerPlanVersionsPanel';

vi.mock('../../api/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../api/client')>();
  return {
    ...actual,
    fetchPlanVersions: vi.fn(),
    fetchPlanVersion: vi.fn(),
  };
});

const mockFetchPlanVersions = client.fetchPlanVersions as Mock;
const mockFetchPlanVersion = client.fetchPlanVersion as Mock;

function renderPanel(
  props: Partial<ComponentProps<typeof PlannerPlanVersionsPanel>> = {},
) {
  const clientQc = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const onSetActive = vi.fn();
  render(
    <QueryClientProvider client={clientQc}>
      <ThemeProvider theme={appTheme}>
        <PlannerPlanVersionsPanel
          planningYear={2025}
          activePlanVersionId={props.activePlanVersionId ?? null}
          onSetActive={props.onSetActive ?? onSetActive}
        />
      </ThemeProvider>
    </QueryClientProvider>,
  );
  return { onSetActive: props.onSetActive ?? onSetActive };
}

describe('PlannerPlanVersionsPanel', () => {
  beforeEach(() => {
    mockFetchPlanVersions.mockReset();
    mockFetchPlanVersion.mockReset();
  });

  it('shows empty state when no versions for planning year', async () => {
    mockFetchPlanVersions.mockResolvedValue({ items: [] });
    renderPanel();
    fireEvent.click(screen.getByRole('button', { name: /Plan versions/i }));
    await waitFor(() => {
      expect(screen.getByTestId('planner-versions-empty')).toBeInTheDocument();
    });
  });

  it('lists two versions with Original/Updated and compare summary', async () => {
    mockFetchPlanVersions.mockResolvedValue({
      items: [
        {
          id: 'ver-new',
          created_at: '2025-03-01T00:00:00Z',
          label: 'updated',
          network_target: 78,
          as_of: { year: 2025, month: 7 },
          planning_year: 2025,
          solver: 'cumulative_slope',
          network_mean_at_save: 71,
          store_count: 2,
          metric_id: 'five_percent',
        },
        {
          id: 'ver-old',
          created_at: '2025-01-01T00:00:00Z',
          label: 'original',
          network_target: 75,
          as_of: { year: 2025, month: 6 },
          planning_year: 2025,
          solver: 'cumulative_slope',
          network_mean_at_save: 70,
          store_count: 2,
          metric_id: 'five_percent',
        },
      ],
    });
    mockFetchPlanVersion.mockImplementation(async (id: string) => ({
      meta: {
        id,
        created_at: id === 'ver-old' ? '2025-01-01T00:00:00Z' : '2025-03-01T00:00:00Z',
        label: id,
        metric_id: 'five_percent',
        direction: 'higher_better',
        solver: 'cumulative_slope',
        network_target: id === 'ver-old' ? 75 : 78,
        as_of: id === 'ver-old' ? { year: 2025, month: 6 } : { year: 2025, month: 7 },
        planning_year: 2025,
        cumulative_start: { year: 2025, month: 1 },
        network_mean_at_save: id === 'ver-old' ? 70 : 71,
        params: {
          history_cap_mode: 'max_mom' as const,
          plateau_ahead_pp: 2,
          mild_rate: 0.5,
          boost_gain: 0.15,
          min_history_cap: 0.25,
          floor: 0,
          ceiling: 100,
        },
      },
      stores: [
        {
          store_id: 1,
          implied_target: id === 'ver-old' ? 80 : 82,
          monthly_target: [{ year: 2025, month: 7, score: id === 'ver-old' ? 78 : 80 }],
          cumulative_planned: [],
        },
      ],
      network_monthly_target: [],
      network_cumulative_planned: [],
    }));

    const { onSetActive } = renderPanel({ activePlanVersionId: 'ver-new' });
    fireEvent.click(screen.getByRole('button', { name: /Plan versions/i }));

    await waitFor(() => {
      expect(screen.getByTestId('planner-version-row-ver-old')).toBeInTheDocument();
      expect(screen.getByTestId('planner-version-row-ver-new')).toBeInTheDocument();
    });
    expect(screen.getByText('Original')).toBeInTheDocument();
    expect(screen.getByText('Updated')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('planner-version-set-active-ver-old'));
    expect(onSetActive).toHaveBeenCalledWith('ver-old');

    await waitFor(() => {
      expect(screen.getByTestId('planner-versions-compare-summary')).toBeInTheDocument();
    });
    expect(screen.getByText(/Network target Δ/i)).toBeInTheDocument();
  });
});
