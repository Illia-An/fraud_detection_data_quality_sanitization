/** Plan version list/compare helpers (SPEC-M004). */

export interface PlanVersionListItemMeta {
  id: string;
  created_at: string;
  label: string | null;
  network_target: number;
  as_of: { year: number; month: number };
  planning_year: number;
  store_count: number;
  network_mean_at_save: number;
}

export interface PlanVersionStoreSlice {
  store_id: number;
  implied_target: number;
  monthly_target: ReadonlyArray<{ year: number; month: number; score: number }>;
}

export interface PlanVersionPayloadSlice {
  meta: {
    id: string;
    network_target: number;
    as_of: { year: number; month: number };
    planning_year: number;
    network_mean_at_save: number;
  };
  stores: ReadonlyArray<PlanVersionStoreSlice>;
}

export type VersionRole = 'original' | 'updated' | null;

/** Items for a planning year, oldest → newest (for Original / Updated labels). */
export function versionsForPlanningYear(
  items: readonly PlanVersionListItemMeta[],
  planningYear: number,
): PlanVersionListItemMeta[] {
  return items
    .filter((item) => item.planning_year === planningYear)
    .slice()
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

/**
 * Role labels: Original = oldest for year; Updated = active if in year,
 * else newest. Other versions return null.
 */
export function versionRole(
  item: PlanVersionListItemMeta,
  yearItemsOldestFirst: readonly PlanVersionListItemMeta[],
  activeId: string | null,
): VersionRole {
  if (yearItemsOldestFirst.length === 0) {
    return null;
  }
  const oldest = yearItemsOldestFirst[0];
  const newest = yearItemsOldestFirst[yearItemsOldestFirst.length - 1];
  if (item.id === oldest.id) {
    return 'original';
  }
  const updatedId =
    activeId != null && yearItemsOldestFirst.some((v) => v.id === activeId)
      ? activeId
      : newest.id;
  if (item.id === updatedId) {
    return 'updated';
  }
  return null;
}

export interface PlanVersionCompareSummary {
  baselineId: string;
  selectedId: string;
  networkTargetDelta: number;
  networkMeanDelta: number;
  asOfChanged: boolean;
  storeCountBaseline: number;
  storeCountSelected: number;
  storesCompared: number;
  storesWithImpliedDelta: number;
  maxAbsImpliedDelta: number;
  monthCellDeltas: number;
  maxAbsMonthDelta: number;
}

function monthKey(year: number, month: number): string {
  return `${year}-${String(month).padStart(2, '0')}`;
}

function monthlyMap(
  rows: ReadonlyArray<{ year: number; month: number; score: number }>,
): Map<string, number> {
  const map = new Map<string, number>();
  for (const row of rows) {
    map.set(monthKey(row.year, row.month), row.score);
  }
  return map;
}

/** Network + store matrix delta between baseline (e.g. Original) and selected. */
export function comparePlanVersions(
  baseline: PlanVersionPayloadSlice,
  selected: PlanVersionPayloadSlice,
): PlanVersionCompareSummary {
  const byStoreBaseline = new Map(baseline.stores.map((s) => [s.store_id, s]));
  const byStoreSelected = new Map(selected.stores.map((s) => [s.store_id, s]));
  const storeIds = new Set([...byStoreBaseline.keys(), ...byStoreSelected.keys()]);

  let storesWithImpliedDelta = 0;
  let maxAbsImpliedDelta = 0;
  let monthCellDeltas = 0;
  let maxAbsMonthDelta = 0;
  let storesCompared = 0;

  for (const storeId of storeIds) {
    const a = byStoreBaseline.get(storeId);
    const b = byStoreSelected.get(storeId);
    if (a == null || b == null) {
      continue;
    }
    storesCompared += 1;
    const impliedDelta = b.implied_target - a.implied_target;
    const absImplied = Math.abs(impliedDelta);
    if (absImplied > 1e-9) {
      storesWithImpliedDelta += 1;
      if (absImplied > maxAbsImpliedDelta) {
        maxAbsImpliedDelta = absImplied;
      }
    }
    const mapA = monthlyMap(a.monthly_target);
    const mapB = monthlyMap(b.monthly_target);
    const keys = new Set([...mapA.keys(), ...mapB.keys()]);
    for (const key of keys) {
      const va = mapA.get(key);
      const vb = mapB.get(key);
      if (va == null || vb == null) {
        continue;
      }
      const d = vb - va;
      if (Math.abs(d) > 1e-9) {
        monthCellDeltas += 1;
        const abs = Math.abs(d);
        if (abs > maxAbsMonthDelta) {
          maxAbsMonthDelta = abs;
        }
      }
    }
  }

  return {
    baselineId: baseline.meta.id,
    selectedId: selected.meta.id,
    networkTargetDelta: selected.meta.network_target - baseline.meta.network_target,
    networkMeanDelta:
      selected.meta.network_mean_at_save - baseline.meta.network_mean_at_save,
    asOfChanged:
      baseline.meta.as_of.year !== selected.meta.as_of.year ||
      baseline.meta.as_of.month !== selected.meta.as_of.month,
    storeCountBaseline: baseline.stores.length,
    storeCountSelected: selected.stores.length,
    storesCompared,
    storesWithImpliedDelta,
    maxAbsImpliedDelta,
    monthCellDeltas,
    maxAbsMonthDelta,
  };
}
