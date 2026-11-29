/** Bridge Slope /simulation → DirectedPlan for At-risk monitoring (as-of alignment). */

import type { SimulationResponse } from '../../schemas/cumulativePlan';
import type { DirectedPlan } from '../../schemas/metricScore';
import type { FivePercentPlan } from '../../schemas/plan';
import { buildAllocatedStorePlans, ymLabel } from './cumulativeSlopeLayers';

/**
 * Pin forecast[handoff] to the last fact so the dashed Simulation line meets
 * the solid fact marker (layers leave sim null through as-of).
 */
export function bridgeForecastAtHandoff(
  forecastYs: (number | null)[],
  handoffIdx: number,
  handoffValue: number | null,
): (number | null)[] {
  if (
    handoffIdx < 0 ||
    handoffIdx >= forecastYs.length ||
    handoffValue == null ||
    !Number.isFinite(handoffValue)
  ) {
    return forecastYs;
  }
  if (forecastYs[handoffIdx] === handoffValue) {
    return forecastYs;
  }
  return forecastYs.map((v, i) => (i === handoffIdx ? handoffValue : v));
}

/**
 * Build a DirectedPlan whose months are Slope `monthly_target` (full planning year).
 * At Slope as-of, plan and cleansed fact both exist → At-risk Behind/Ahead populate.
 * Equal-mean draft horizon months alone start *after* last fact and yield 100% No actual.
 */
export function directedPlanFromSlopeSimulation(
  sim: SimulationResponse,
  base?: Pick<DirectedPlan, 'direction' | 'unit'> | null,
): FivePercentPlan {
  const template = sim.stores[0]?.monthly_target ?? [];

  const chain_trajectory = template.map((point) => {
    const scores: number[] = [];
    for (const store of sim.stores) {
      const hit = store.monthly_target.find(
        (m) => m.year === point.year && m.month === point.month,
      );
      if (hit != null) {
        scores.push(hit.score);
      }
    }
    const score =
      scores.length > 0
        ? scores.reduce((a, b) => a + b, 0) / scores.length
        : point.score;
    return { year: point.year, month: point.month, score };
  });

  return {
    metric_id: 'five_percent',
    direction: base?.direction ?? 'higher_is_better',
    unit: base?.unit ?? '%',
    target: sim.network.network_target,
    current_chain: sim.network.network_mean_as_of,
    required_change: Math.max(
      0,
      sim.network.network_target - sim.network.network_mean_as_of,
    ),
    final_chain: sim.network.projected_network_mean_eoy,
    feasible: sim.network.feasible,
    chain_trajectory,
    projections: sim.stores.map((store) => ({
      store_id: store.store_id,
      months: store.monthly_target,
    })),
  };
}

/**
 * DirectedPlan from client S1–S4 history-cum path (same grain as Slope / Inspect Plan).
 * Use for the store×month heatmap so cells match the blue Plan series — not solver
 * `monthly_target` (that stays on At-risk monitoring via {@link directedPlanFromSlopeSimulation}).
 */
export function directedPlanFromHistoryCumSlope(
  sim: SimulationResponse,
  base?: Pick<DirectedPlan, 'direction' | 'unit'> | null,
): FivePercentPlan {
  const allocated = buildAllocatedStorePlans(sim);
  const { spine, labels, networkPlanYs, byStore } = allocated;

  const chain_trajectory: { year: number; month: number; score: number }[] = [];
  for (let i = 0; i < spine.length; i += 1) {
    const ym = spine[i]!;
    if (ym.year !== sim.planning_year) {
      continue;
    }
    const score = networkPlanYs[i];
    if (score == null || !Number.isFinite(score)) {
      continue;
    }
    chain_trajectory.push({ year: ym.year, month: ym.month, score });
  }

  return {
    metric_id: 'five_percent',
    direction: base?.direction ?? 'higher_is_better',
    unit: base?.unit ?? '%',
    target: sim.network.network_target,
    current_chain: sim.network.network_mean_as_of,
    required_change: Math.max(
      0,
      sim.network.network_target - sim.network.network_mean_as_of,
    ),
    final_chain: sim.network.projected_network_mean_eoy,
    feasible: sim.network.feasible,
    chain_trajectory,
    projections: sim.stores.map((store) => {
      const storePlan = byStore.get(store.store_id);
      const months = chain_trajectory.map((point) => {
        const idx = labels.indexOf(ymLabel(point.year, point.month));
        const score =
          idx >= 0 && storePlan?.planYs[idx] != null && Number.isFinite(storePlan.planYs[idx]!)
            ? storePlan.planYs[idx]!
            : point.score;
        return { year: point.year, month: point.month, score };
      });
      return { store_id: store.store_id, months };
    }),
  };
}

/** Prefer as-of that exists on the monitoring plan months (dropdown + insights). */
export function clampAsOfToPlanMonths(
  preferred: { year: number; month: number } | null | undefined,
  planMonths: ReadonlyArray<{ year: number; month: number }>,
  fallback: { year: number; month: number } | null | undefined,
): { year: number; month: number } | null {
  if (planMonths.length === 0) {
    return preferred ?? fallback ?? null;
  }
  if (
    preferred != null &&
    planMonths.some((m) => m.year === preferred.year && m.month === preferred.month)
  ) {
    return preferred;
  }
  if (
    fallback != null &&
    planMonths.some((m) => m.year === fallback.year && m.month === fallback.month)
  ) {
    return fallback;
  }
  return { year: planMonths[0].year, month: planMonths[0].month };
}
