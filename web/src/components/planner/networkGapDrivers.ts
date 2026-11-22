/** Network period → store/month attribution (SPEC-M007). */

import {
  directionAwareDeviation,
  metricScore,
  type DirectedPlan,
  type MetricScorePanel,
} from '../../schemas/metricScore';

export interface NetworkGapDriver {
  store_id: number;
  planned: number | null;
  actual: number | null;
  deviation: number | null;
  /** Equal-weight contribution to network Δ (deviation / n when both present). */
  contributionPp: number | null;
}

export interface NetworkGapDriversResult {
  year: number;
  month: number;
  networkDelta: number | null;
  storeCount: number;
  drivers: NetworkGapDriver[];
  emptyReason: 'no_actual' | 'on_plan' | null;
}

const ON_PLAN_EPS = 1e-6;

/**
 * Rank stores by |contribution| to the equal-weight network gap for one month.
 * Top-N only; emptyReason when no facts or all on-plan.
 */
export function networkGapDriversForMonth(
  plan: DirectedPlan,
  panel: MetricScorePanel,
  year: number,
  month: number,
  opts: { topN?: number; bandPp?: number } = {},
): NetworkGapDriversResult {
  const topN = opts.topN ?? 10;
  const bandPp = opts.bandPp ?? 0;
  const n = plan.projections.length;
  const drivers: NetworkGapDriver[] = [];
  let sumDev = 0;
  let counted = 0;

  for (const projection of plan.projections) {
    const planned =
      projection.months.find((m) => m.year === year && m.month === month)?.score ?? null;
    const row = panel.rows.find(
      (r) => r.store_id === projection.store_id && r.year === year && r.month === month,
    );
    const actual = metricScore(row);
    const deviation = directionAwareDeviation(actual, planned, plan.direction);
    let contributionPp: number | null = null;
    if (deviation != null && n > 0) {
      contributionPp = deviation / n;
      sumDev += deviation;
      counted += 1;
    }
    drivers.push({
      store_id: projection.store_id,
      planned,
      actual,
      deviation,
      contributionPp,
    });
  }

  const networkDelta = counted > 0 && n > 0 ? sumDev / n : null;

  if (networkDelta == null) {
    return {
      year,
      month,
      networkDelta: null,
      storeCount: n,
      drivers: [],
      emptyReason: 'no_actual',
    };
  }

  const band = Math.max(0, bandPp);
  const ranked = drivers
    .filter((d) => d.contributionPp != null && Math.abs(d.contributionPp) > band / Math.max(n, 1))
    .sort(
      (a, b) =>
        Math.abs(b.contributionPp ?? 0) - Math.abs(a.contributionPp ?? 0) ||
        a.store_id - b.store_id,
    )
    .slice(0, Math.max(1, topN));

  if (Math.abs(networkDelta) <= ON_PLAN_EPS || ranked.length === 0) {
    return {
      year,
      month,
      networkDelta,
      storeCount: n,
      drivers: [],
      emptyReason: 'on_plan',
    };
  }

  return {
    year,
    month,
    networkDelta,
    storeCount: n,
    drivers: ranked,
    emptyReason: null,
  };
}
