import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { describe, expect, it, vi } from 'vitest';

import { appTheme } from '../../theme';
import type { PlanMonitoringInsights } from '../../schemas/planMonitoring';
import { AtRiskRecommendationsPanel } from './AtRiskRecommendationsPanel';

const insights: PlanMonitoringInsights = {
  as_of_year: 2025,
  as_of_month: 6,
  band_pp: 0.5,
  chain: { planned: 72, actual: 70, on_track: false },
  months: [],
  stores: [
    { store_id: 10, signal: 'behind_plan', planned: 75, actual: 68, deviation: -7 },
    { store_id: 20, signal: 'ahead_of_plan', planned: 75, actual: 82, deviation: 7 },
  ],
  summary: { ahead: 1, on_plan: 0, behind: 1, insufficient: 0 },
};

describe('AtRiskRecommendationsPanel', () => {
  it('shows lift-behind recommendation with consequence and Apply dirties via callback', () => {
    const onApplyLiftBehind = vi.fn();
    render(
      <ThemeProvider theme={appTheme}>
        <AtRiskRecommendationsPanel
          insights={insights}
          onInspect={vi.fn()}
          onApplyLiftBehind={onApplyLiftBehind}
        />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('atrisk-recommendations-panel')).toBeInTheDocument();
    expect(screen.getByTestId('atrisk-reco-lift-behind')).toBeInTheDocument();
    expect(screen.getByTestId('atrisk-reco-consequence-lift-behind')).toHaveTextContent(
      /session draft|טיוטת/i,
    );
    fireEvent.click(screen.getByTestId('atrisk-reco-apply-lift-behind'));
    expect(onApplyLiftBehind).toHaveBeenCalled();
  });
});
