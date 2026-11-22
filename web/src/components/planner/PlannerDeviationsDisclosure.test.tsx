import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { describe, expect, it, vi } from 'vitest';

import { appTheme } from '../../theme';
import type { DirectedPlan } from '../../schemas/metricScore';
import { PlannerDeviationsDisclosure } from './PlannerDeviationsDisclosure';

const plan: DirectedPlan = {
  direction: 'higher_is_better',
  unit: '%',
  target: 75,
  current_chain: 70,
  required_change: 5,
  final_chain: 75,
  feasible: true,
  chain_trajectory: [
    { year: 2025, month: 4, score: 71 },
    { year: 2025, month: 5, score: 74 },
  ],
  projections: [
    {
      store_id: 10,
      months: [
        { year: 2025, month: 4, score: 72 },
        { year: 2025, month: 5, score: 75 },
      ],
    },
    {
      store_id: 20,
      months: [
        { year: 2025, month: 4, score: 70 },
        { year: 2025, month: 5, score: 73 },
      ],
    },
  ],
};

const panel = {
  rows: [
    { store_id: 10, year: 2025, month: 4, five_percent: 72 },
    { store_id: 20, year: 2025, month: 4, five_percent: 64 },
  ],
};

describe('PlannerDeviationsDisclosure', () => {
  it('keeps matrix collapsed until expanded, then shows period + heatmap', () => {
    render(
      <ThemeProvider theme={appTheme}>
        <PlannerDeviationsDisclosure
          plan={plan}
          panel={panel}
          months={[
            { year: 2025, month: 4, estimate: 71, actual: 68, delta: -3 },
            { year: 2025, month: 5, estimate: 74, actual: null, delta: null },
          ]}
          asOfYear={2025}
          asOfMonth={3}
          onInspect={vi.fn()}
        />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('planner-deviations-disclosure')).toBeInTheDocument();
    expect(screen.queryByTestId('chain-plan-dashboard')).not.toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: /Period deviations/i }));
    expect(screen.getByTestId('chain-plan-dashboard')).toBeVisible();
    expect(screen.getByTestId('projection-heatmap')).toBeVisible();
    expect(screen.getAllByText("Apr '25").length).toBeGreaterThanOrEqual(2);
  });

  it('opens gap drivers from network Δ and Inspect navigates', () => {
    const onInspect = vi.fn();
    render(
      <ThemeProvider theme={appTheme}>
        <PlannerDeviationsDisclosure
          plan={plan}
          panel={panel}
          months={[{ year: 2025, month: 4, estimate: 71, actual: 68, delta: -3 }]}
          asOfYear={2025}
          asOfMonth={3}
          onInspect={onInspect}
        />
      </ThemeProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Period deviations/i }));
    fireEvent.click(screen.getByTestId('chain-plan-delta-2025-04'));
    expect(screen.getByTestId('planner-gap-drivers-list')).toBeInTheDocument();
    expect(screen.getByTestId('planner-gap-driver-20')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('planner-gap-driver-inspect-20'));
    expect(onInspect).toHaveBeenCalledWith(20);
  });
});
