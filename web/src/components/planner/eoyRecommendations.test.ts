import { describe, expect, it } from 'vitest';

import type { PlanMonitoringInsights } from '../../schemas/planMonitoring';
import { buildEoyRecommendations } from './eoyRecommendations';

const baseInsights = (partial: Partial<PlanMonitoringInsights['summary']> & {
  stores?: PlanMonitoringInsights['stores'];
}): PlanMonitoringInsights => ({
  as_of_year: 2025,
  as_of_month: 6,
  band_pp: 0.5,
  chain: { planned: 72, actual: 70, on_track: false },
  months: [],
  stores: partial.stores ?? [],
  summary: {
    ahead: partial.ahead ?? 0,
    on_plan: partial.on_plan ?? 0,
    behind: partial.behind ?? 0,
    insufficient: partial.insufficient ?? 0,
  },
});

describe('buildEoyRecommendations', () => {
  it('returns empty without insights', () => {
    expect(buildEoyRecommendations(null)).toEqual([]);
  });

  it('adds unreachable and lift-behind when ahead+behind exist', () => {
    const insights = baseInsights({
      ahead: 2,
      behind: 3,
      stores: [
        { store_id: 1, signal: 'behind_plan', planned: 75, actual: 70, deviation: -5 },
        { store_id: 2, signal: 'ahead_of_plan', planned: 75, actual: 80, deviation: 5 },
      ],
    });
    const recs = buildEoyRecommendations(insights, [
      {
        store_id: 9,
        implied_target: 90,
        suggested_implied_target: 82,
        reason: 'above_history_cap',
        network_impact_pp: -0.4,
      },
    ]);
    expect(recs.some((r) => r.kind === 'unreachable')).toBe(true);
    expect(recs.some((r) => r.kind === 'lift_behind')).toBe(true);
    expect(recs.some((r) => r.kind === 'inspect_behind')).toBe(true);
    const ahead = recs.find((r) => r.kind === 'hold_ahead');
    expect(ahead?.applyAction).toBe('lift_behind');
    expect(recs.every((r) => r.consequenceKey.startsWith('planner.reco.consequence.'))).toBe(
      true,
    );
  });

  it('adds status-quo forecast when EOY + target provided', () => {
    const insights = baseInsights({ ahead: 0, behind: 0, stores: [] });
    const recs = buildEoyRecommendations(insights, [], {
      eoyForecast: 73.2,
      networkTarget: 75,
    });
    const status = recs.find((r) => r.kind === 'status_quo');
    expect(status).toBeDefined();
    expect(status?.params.eoy).toBe('73.2');
    expect(status?.params.gap).toBe('-1.8');
    expect(status?.applyAction).toBe('none');
  });

  it('caps list length', () => {
    const stores = Array.from({ length: 8 }, (_, i) => ({
      store_id: i + 1,
      signal: 'behind_plan' as const,
      planned: 75,
      actual: 70 - i,
      deviation: -(5 + i),
    }));
    const recs = buildEoyRecommendations(baseInsights({ behind: 8, stores }), [], {
      maxItems: 3,
    });
    expect(recs.length).toBeLessThanOrEqual(3);
  });
});
