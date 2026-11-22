import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { describe, expect, it } from 'vitest';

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
  ],
};

describe('PlannerDeviationsDisclosure', () => {
  it('keeps matrix collapsed until expanded, then shows period + heatmap', () => {
    render(
      <ThemeProvider theme={appTheme}>
        <PlannerDeviationsDisclosure
          plan={plan}
          months={[
            { year: 2025, month: 4, estimate: 71, actual: 70, delta: -1 },
            { year: 2025, month: 5, estimate: 74, actual: null, delta: null },
          ]}
          asOfYear={2025}
          asOfMonth={3}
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
});
