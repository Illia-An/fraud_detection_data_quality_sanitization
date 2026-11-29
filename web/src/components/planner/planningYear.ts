/** Planning-year helpers for Survey Planner (SPEC-M002). */

export interface YearMonthRef {
  year: number;
  month: number;
}

/** Distinct years present in panel references, ascending. */
export function availablePlanningYears(refs: readonly YearMonthRef[]): number[] {
  const years = new Set(refs.map((r) => r.year));
  return [...years].sort((a, b) => a - b);
}

/**
 * Last cleansed fact on or before Dec(planningYear).
 * Used as as-of / legacy Run reference when the user does not override.
 */
export function lastFactOnOrBeforePlanningYear(
  refs: readonly YearMonthRef[],
  planningYear: number,
): YearMonthRef | null {
  let best: YearMonthRef | null = null;
  for (const ref of refs) {
    if (ref.year > planningYear) {
      continue;
    }
    if (ref.year === planningYear && ref.month > 12) {
      continue;
    }
    if (
      best == null ||
      ref.year > best.year ||
      (ref.year === best.year && ref.month > best.month)
    ) {
      best = ref;
    }
  }
  return best;
}

/** Cumulative start for Save/Sim: January of the selected planning year. */
export function cumulativeStartForPlanningYear(planningYear: number): YearMonthRef {
  return { year: planningYear, month: 1 };
}

/**
 * as-of for POST /simulation (SPEC-M002 D-M002-2).
 * Must be ≤ Dec(planningYear) — never a plan-horizon month after year-end
 * (e.g. chain_trajectory[0] after a Dec reference causes API 422).
 */
export function slopeAsOfForPlanningYear(
  refs: readonly YearMonthRef[],
  planningYear: number,
  preferred?: YearMonthRef | null,
): YearMonthRef | null {
  const lastFact = lastFactOnOrBeforePlanningYear(refs, planningYear);
  if (lastFact == null) {
    return null;
  }
  if (preferred == null) {
    return lastFact;
  }
  const afterYearEnd =
    preferred.year > planningYear ||
    (preferred.year === planningYear && preferred.month > 12);
  const afterLastFact =
    preferred.year > lastFact.year ||
    (preferred.year === lastFact.year && preferred.month > lastFact.month);
  const beforeCumulativeStart =
    preferred.year < planningYear ||
    (preferred.year === planningYear && preferred.month < 1);
  if (afterYearEnd || afterLastFact || beforeCumulativeStart) {
    return lastFact;
  }
  return preferred;
}

/**
 * Prefer max year in refs; else `fallbackYear` (e.g. calendar year).
 */
export function defaultPlanningYear(
  refs: readonly YearMonthRef[],
  fallbackYear: number,
): number {
  const years = availablePlanningYears(refs);
  if (years.length === 0) {
    return fallbackYear;
  }
  return years[years.length - 1]!;
}
