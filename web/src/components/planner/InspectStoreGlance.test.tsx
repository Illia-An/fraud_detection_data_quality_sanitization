import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { describe, expect, it } from 'vitest';

import type { FivePercentPlan } from '../../schemas/plan';
import type { PlanMonitoringInsights } from '../../schemas/planMonitoring';
import { appTheme } from '../../theme';
import type { InspectSlopeAlign } from './cumulativeSlopeLayers';
import { InspectStoreGlance } from './InspectStoreGlance';

const plan: FivePercentPlan = {
  metric_id: 'five_percent',
  unit: '%',
  direction: 'higher_is_better',
  target: 75,
  current_chain: 70,
  required_change: 5,
  final_chain: 74,
  feasible: true,
  chain_trajectory: [
    { year: 2025, month: 4, score: 71 },
    { year: 2025, month: 5, score: 74 },
  ],
  projections: [
    {
      store_id: 10,
      months: [
        { year: 2025, month: 4, score: 68 },
        { year: 2025, month: 5, score: 72 },
      ],
    },
  ],
};

const insights: PlanMonitoringInsights = {
  as_of_year: 2025,
  as_of_month: 4,
  band_pp: 1,
  chain: { planned: 71, actual: 66, on_track: false },
  months: [],
  stores: [
    {
      store_id: 10,
      signal: 'behind_plan',
      planned: 68,
      actual: 66,
      deviation: -2,
    },
  ],
  summary: { ahead: 0, on_plan: 0, behind: 1, insufficient: 0 },
};

describe('InspectStoreGlance', () => {
  it('shows as-of metrics and lifts End when draftLast is set', () => {
    const { rerender } = render(
      <ThemeProvider theme={appTheme}>
        <InspectStoreGlance
          plan={plan}
          insights={insights}
          storeId={10}
          baselineRows={[{ store_id: 10, five_percent: 65 }]}
          draftLast={null}
        />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('inspect-store-glance')).toBeInTheDocument();
    expect(screen.getByText(/Fact \(2025-04\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Plan \(2025-04\)/i)).toBeInTheDocument();
    expect(screen.queryByTestId('inspect-fact-as-of-hint')).not.toBeInTheDocument();
    expect(screen.getByText('65.0% → 72.0%')).toBeInTheDocument();
    expect(screen.getByText('+6.0 pp')).toBeInTheDocument();

    rerender(
      <ThemeProvider theme={appTheme}>
        <InspectStoreGlance
          plan={plan}
          insights={insights}
          storeId={10}
          baselineRows={[{ store_id: 10, five_percent: 65 }]}
          draftLast={80}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('65.0% → 80.0%')).toBeInTheDocument();
    expect(screen.getByText('+14.0 pp')).toBeInTheDocument();
  });

  it('prefers At-risk monitoring fact/plan/gap over slope align (which mirrors actual)', () => {
    const slopeAlign: InspectSlopeAlign = {
      factMonth: '2025-12',
      fact: 58,
      planAtFact: 58,
      planEndMonthly: 72,
      eoyPlanCumulative: 68,
      eoyForecastCumulative: 64.2,
      declaredAsOfLabel: '2026-01',
    };
    render(
      <ThemeProvider theme={appTheme}>
        <InspectStoreGlance
          plan={plan}
          insights={insights}
          storeId={10}
          baselineRows={[{ store_id: 10, five_percent: 65 }]}
          draftLast={null}
          slopeAlign={slopeAlign}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText(/Fact \(2025-04\)/i)).toBeInTheDocument();
    expect(screen.getByText('66.0%')).toBeInTheDocument();
    expect(screen.getAllByText('68.0%').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('−2.0 pp')).toBeInTheDocument();
    expect(screen.getByText('Baseline → End')).toBeInTheDocument();
    expect(screen.getByText('65.0% → 72.0%')).toBeInTheDocument();
    expect(screen.getByText('EOY plan')).toBeInTheDocument();
    expect(screen.getByText('EOY forecast')).toBeInTheDocument();
    expect(screen.getByText('64.2%')).toBeInTheDocument();
  });

  it('falls back to slope align when monitoring has no actual', () => {
    const emptyMonitor: PlanMonitoringInsights = {
      ...insights,
      stores: [
        {
          store_id: 10,
          signal: 'insufficient_history',
          planned: null,
          actual: null,
          deviation: null,
        },
      ],
      summary: { ahead: 0, on_plan: 0, behind: 0, insufficient: 1 },
    };
    const slopeAlign: InspectSlopeAlign = {
      factMonth: '2025-12',
      fact: 58,
      planAtFact: 60,
      planEndMonthly: 72,
      eoyPlanCumulative: 68,
      eoyForecastCumulative: 64.2,
      declaredAsOfLabel: '2026-01',
    };
    render(
      <ThemeProvider theme={appTheme}>
        <InspectStoreGlance
          plan={plan}
          insights={emptyMonitor}
          storeId={10}
          baselineRows={[{ store_id: 10, five_percent: 65 }]}
          draftLast={null}
          slopeAlign={slopeAlign}
        />
      </ThemeProvider>,
    );

    expect(screen.getByText('Fact (2025-12)')).toBeInTheDocument();
    expect(screen.getByText('58.0%')).toBeInTheDocument();
    expect(screen.getByText('60.0%')).toBeInTheDocument();
  });
});
