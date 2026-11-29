import { describe, expect, it } from 'vitest';

import type { DirectedPlan } from '../../schemas/metricScore';
import { networkGapDriversForMonth } from './networkGapDrivers';

const plan: DirectedPlan = {
  direction: 'higher_is_better',
  unit: '%',
  target: 75,
  current_chain: 70,
  required_change: 5,
  final_chain: 75,
  feasible: true,
  chain_trajectory: [{ year: 2025, month: 4, score: 72 }],
  projections: [
    { store_id: 1, months: [{ year: 2025, month: 4, score: 74 }] },
    { store_id: 2, months: [{ year: 2025, month: 4, score: 70 }] },
    { store_id: 3, months: [{ year: 2025, month: 4, score: 72 }] },
  ],
};

describe('networkGapDriversForMonth', () => {
  it('returns no_actual when panel has no facts', () => {
    const result = networkGapDriversForMonth(plan, { rows: [] }, 2025, 4);
    expect(result.emptyReason).toBe('no_actual');
    expect(result.drivers).toEqual([]);
  });

  it('returns on_plan when all stores match plan', () => {
    const result = networkGapDriversForMonth(
      plan,
      {
        rows: [
          { store_id: 1, year: 2025, month: 4, five_percent: 74 },
          { store_id: 2, year: 2025, month: 4, five_percent: 70 },
          { store_id: 3, year: 2025, month: 4, five_percent: 72 },
        ],
      },
      2025,
      4,
    );
    expect(result.emptyReason).toBe('on_plan');
    expect(result.drivers).toEqual([]);
  });

  it('orders drivers by |contribution| and exposes network Δ', () => {
    const result = networkGapDriversForMonth(
      plan,
      {
        rows: [
          { store_id: 1, year: 2025, month: 4, five_percent: 74 }, // 0
          { store_id: 2, year: 2025, month: 4, five_percent: 64 }, // -6
          { store_id: 3, year: 2025, month: 4, five_percent: 70 }, // -2
        ],
      },
      2025,
      4,
      { topN: 2 },
    );
    expect(result.emptyReason).toBeNull();
    expect(result.networkDelta).toBeCloseTo((-6 - 2) / 3, 5);
    expect(result.drivers.map((d) => d.store_id)).toEqual([2, 3]);
    expect(result.drivers[0].contributionPp).toBeCloseTo(-6 / 3, 5);
  });
});
