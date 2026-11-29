import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { describe, expect, it } from 'vitest';

import { appTheme } from '../theme';
import { ChainPlanDashboard } from './ChainPlanDashboard';

describe('ChainPlanDashboard', () => {
  it('renders plan / target / fact rows with Slope-style month labels', () => {
    render(
      <ThemeProvider theme={appTheme}>
        <ChainPlanDashboard
          referenceLabel="2025-03"
          target={75}
          months={[
            { year: 2025, month: 4, estimate: 71, actual: 70, delta: -1 },
            { year: 2025, month: 5, estimate: 74, actual: null, delta: null },
          ]}
        />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('chain-plan-dashboard')).toBeInTheDocument();
    expect(screen.getByText('Plan')).toBeInTheDocument();
    expect(screen.getByText('Target')).toBeInTheDocument();
    expect(screen.getByText('Fact')).toBeInTheDocument();
    expect(screen.getByText("Apr '25")).toBeInTheDocument();
    expect(screen.getByText('May')).toBeInTheDocument();
    expect(screen.getByText(/EOY plan/i)).toBeInTheDocument();
    expect(screen.getByText(/short/i)).toBeInTheDocument();
    expect(screen.getByText(/facts 1\/2/i)).toBeInTheDocument();
    expect(screen.getByTestId('chain-plan-cum-plan')).toBeInTheDocument();
    expect(screen.getByTestId('chain-plan-cum-fact')).toBeInTheDocument();
  });
});
