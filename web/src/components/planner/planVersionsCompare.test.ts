import { describe, expect, it } from 'vitest';

import {
  comparePlanVersions,
  versionRole,
  versionsForPlanningYear,
  type PlanVersionListItemMeta,
  type PlanVersionPayloadSlice,
} from './planVersionsCompare';

function item(
  partial: Partial<PlanVersionListItemMeta> & Pick<PlanVersionListItemMeta, 'id' | 'created_at'>,
): PlanVersionListItemMeta {
  return {
    label: null,
    network_target: 75,
    as_of: { year: 2025, month: 6 },
    planning_year: 2025,
    store_count: 2,
    network_mean_at_save: 70,
    ...partial,
  };
}

describe('versionsForPlanningYear', () => {
  it('filters and sorts oldest first', () => {
    const items = [
      item({ id: 'b', created_at: '2025-02-01T00:00:00Z', planning_year: 2025 }),
      item({ id: 'a', created_at: '2025-01-01T00:00:00Z', planning_year: 2025 }),
      item({ id: 'c', created_at: '2024-01-01T00:00:00Z', planning_year: 2024 }),
    ];
    expect(versionsForPlanningYear(items, 2025).map((v) => v.id)).toEqual(['a', 'b']);
  });

  it('returns empty when none match', () => {
    expect(versionsForPlanningYear([item({ id: 'x', created_at: '2025-01-01T00:00:00Z' })], 2024)).toEqual(
      [],
    );
  });
});

describe('versionRole', () => {
  const yearItems = [
    item({ id: 'old', created_at: '2025-01-01T00:00:00Z' }),
    item({ id: 'mid', created_at: '2025-02-01T00:00:00Z' }),
    item({ id: 'new', created_at: '2025-03-01T00:00:00Z' }),
  ];

  it('marks oldest as original and active as updated', () => {
    expect(versionRole(yearItems[0], yearItems, 'mid')).toBe('original');
    expect(versionRole(yearItems[1], yearItems, 'mid')).toBe('updated');
    expect(versionRole(yearItems[2], yearItems, 'mid')).toBeNull();
  });

  it('falls back Updated to newest when active missing', () => {
    expect(versionRole(yearItems[2], yearItems, null)).toBe('updated');
    expect(versionRole(yearItems[1], yearItems, 'other')).toBeNull();
  });
});

describe('comparePlanVersions', () => {
  const baseline: PlanVersionPayloadSlice = {
    meta: {
      id: 'base',
      network_target: 75,
      as_of: { year: 2025, month: 6 },
      planning_year: 2025,
      network_mean_at_save: 70,
    },
    stores: [
      {
        store_id: 1,
        implied_target: 80,
        monthly_target: [
          { year: 2025, month: 7, score: 78 },
          { year: 2025, month: 8, score: 80 },
        ],
      },
      {
        store_id: 2,
        implied_target: 70,
        monthly_target: [{ year: 2025, month: 7, score: 70 }],
      },
    ],
  };

  it('summarizes empty-identical pair', () => {
    const summary = comparePlanVersions(baseline, baseline);
    expect(summary.networkTargetDelta).toBe(0);
    expect(summary.storesWithImpliedDelta).toBe(0);
    expect(summary.monthCellDeltas).toBe(0);
    expect(summary.asOfChanged).toBe(false);
  });

  it('reports network and store matrix deltas', () => {
    const selected: PlanVersionPayloadSlice = {
      meta: {
        id: 'sel',
        network_target: 78,
        as_of: { year: 2025, month: 7 },
        planning_year: 2025,
        network_mean_at_save: 71.5,
      },
      stores: [
        {
          store_id: 1,
          implied_target: 82,
          monthly_target: [
            { year: 2025, month: 7, score: 79 },
            { year: 2025, month: 8, score: 82 },
          ],
        },
        {
          store_id: 2,
          implied_target: 70,
          monthly_target: [{ year: 2025, month: 7, score: 70 }],
        },
      ],
    };
    const summary = comparePlanVersions(baseline, selected);
    expect(summary.networkTargetDelta).toBe(3);
    expect(summary.networkMeanDelta).toBe(1.5);
    expect(summary.asOfChanged).toBe(true);
    expect(summary.storesCompared).toBe(2);
    expect(summary.storesWithImpliedDelta).toBe(1);
    expect(summary.maxAbsImpliedDelta).toBe(2);
    expect(summary.monthCellDeltas).toBe(2);
    expect(summary.maxAbsMonthDelta).toBe(2);
  });
});
