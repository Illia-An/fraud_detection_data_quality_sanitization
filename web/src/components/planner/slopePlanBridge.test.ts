import { describe, expect, it } from 'vitest';

import type { SimulationResponse } from '../../schemas/cumulativePlan';
import { buildNetworkCumulativeSlopeLayers } from './cumulativeSlopeLayers';
import {
  bridgeForecastAtHandoff,
  clampAsOfToPlanMonths,
  directedPlanFromHistoryCumSlope,
  directedPlanFromSlopeSimulation,
} from './slopePlanBridge';

const sim: SimulationResponse = {
  as_of: { year: 2026, month: 9 },
  planning_year: 2026,
  active_plan_version_id: null,
  network: {
    network_target: 75,
    network_mean_as_of: 71,
    projected_network_mean_eoy: 74,
    feasible: true,
    store_count: 2,
  },
  stores: [
    {
      store_id: 1,
      monthly_target: [
        { year: 2026, month: 9, score: 70 },
        { year: 2026, month: 10, score: 72 },
      ],
      cumulative_planned: [],
      actual: [{ year: 2026, month: 9, score: 68 }],
      cumulative_actual: [],
      simulation: [],
      cumulative_actual_or_simulation: [],
      implied_target: 75,
      gap_to_mean: 1,
      slope: 0.5,
      unreachable: false,
      suggested_implied_target: null,
      capped: false,
    },
    {
      store_id: 2,
      monthly_target: [
        { year: 2026, month: 9, score: 72 },
        { year: 2026, month: 10, score: 74 },
      ],
      cumulative_planned: [],
      actual: [{ year: 2026, month: 9, score: 71 }],
      cumulative_actual: [],
      simulation: [],
      cumulative_actual_or_simulation: [],
      implied_target: 75,
      gap_to_mean: -1,
      slope: 0.4,
      unreachable: false,
      suggested_implied_target: null,
      capped: false,
    },
  ],
  unreachable: [],
};

/** Rich enough for S1–S4 allocate (history cum + PY spine). */
function historyCumSim(): SimulationResponse {
  return {
    as_of: { year: 2025, month: 3 },
    planning_year: 2025,
    active_plan_version_id: null,
    network: {
      network_target: 75,
      network_mean_as_of: 70,
      projected_network_mean_eoy: 72,
      feasible: false,
      store_count: 1,
    },
    stores: [
      {
        store_id: 10,
        monthly_target: [
          { year: 2025, month: 1, score: 60 },
          { year: 2025, month: 2, score: 61 },
          { year: 2025, month: 3, score: 62 },
          { year: 2025, month: 4, score: 63 },
        ],
        cumulative_planned: [
          { year: 2025, month: 1, score: 60 },
          { year: 2025, month: 2, score: 60.5 },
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
}

describe('directedPlanFromSlopeSimulation', () => {
  it('exposes planning-year months including Slope as-of', () => {
    const plan = directedPlanFromSlopeSimulation(sim, {
      direction: 'higher_is_better',
      unit: '%',
    });
    expect(plan.chain_trajectory.map((m) => `${m.year}-${m.month}`)).toEqual([
      '2026-9',
      '2026-10',
    ]);
    expect(plan.chain_trajectory[0].score).toBeCloseTo(71, 5);
    expect(plan.projections).toHaveLength(2);
    expect(plan.current_chain).toBe(71);
  });
});

describe('directedPlanFromHistoryCumSlope', () => {
  it('matches network S1–S4 planYs for planning-year months', () => {
    const rich = historyCumSim();
    const plan = directedPlanFromHistoryCumSlope(rich, {
      direction: 'higher_is_better',
      unit: '%',
    });
    const layers = buildNetworkCumulativeSlopeLayers(rich);
    expect(plan.projections).toHaveLength(1);
    expect(plan.chain_trajectory.length).toBeGreaterThan(0);
    for (const point of plan.chain_trajectory) {
      const labelIdx = layers.labels.findIndex((l) => {
        const [y, m] = l.split('-').map(Number);
        return y === point.year && m === point.month;
      });
      expect(labelIdx).toBeGreaterThanOrEqual(0);
      expect(point.score).toBeCloseTo(layers.planYs[labelIdx] as number, 5);
      expect(
        plan.projections[0]!.months.find((m) => m.month === point.month)?.score,
      ).toBeCloseTo(point.score, 5);
    }
    // Solver monthly_target is a short template; history-cum covers full PY spine.
    const monthly = directedPlanFromSlopeSimulation(rich, {
      direction: 'higher_is_better',
      unit: '%',
    });
    expect(plan.chain_trajectory.length).toBeGreaterThan(monthly.chain_trajectory.length);
  });
});

describe('bridgeForecastAtHandoff', () => {
  it('pins forecast at handoff to last fact', () => {
    const forecast = [null, null, null, 63, 64];
    expect(bridgeForecastAtHandoff(forecast, 2, 62)).toEqual([null, null, 62, 63, 64]);
  });

  it('is a no-op when handoff is missing', () => {
    const forecast = [null, 63];
    expect(bridgeForecastAtHandoff(forecast, -1, 62)).toBe(forecast);
    expect(bridgeForecastAtHandoff(forecast, 0, null)).toBe(forecast);
  });
});

describe('clampAsOfToPlanMonths', () => {
  const months = [
    { year: 2026, month: 9 },
    { year: 2026, month: 10 },
  ];

  it('keeps preferred when on the plan', () => {
    expect(clampAsOfToPlanMonths({ year: 2026, month: 9 }, months, null)).toEqual({
      year: 2026,
      month: 9,
    });
  });

  it('falls back when preferred is off-plan', () => {
    expect(
      clampAsOfToPlanMonths({ year: 2026, month: 1 }, months, { year: 2026, month: 9 }),
    ).toEqual({ year: 2026, month: 9 });
  });
});
