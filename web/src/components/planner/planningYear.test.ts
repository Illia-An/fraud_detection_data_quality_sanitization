import { describe, expect, it } from 'vitest';

import {
  availablePlanningYears,
  cumulativeStartForPlanningYear,
  defaultPlanningYear,
  lastFactOnOrBeforePlanningYear,
  slopeAsOfForPlanningYear,
} from './planningYear';

const refs = [
  { year: 2025, month: 6 },
  { year: 2025, month: 12 },
  { year: 2026, month: 1 },
  { year: 2026, month: 3 },
];

describe('planningYear helpers', () => {
  it('lists distinct years ascending', () => {
    expect(availablePlanningYears(refs)).toEqual([2025, 2026]);
  });

  it('defaults to the latest year in the panel', () => {
    expect(defaultPlanningYear(refs, 2030)).toBe(2026);
    expect(defaultPlanningYear([], 2030)).toBe(2030);
  });

  it('picks last fact on or before Dec of planning year', () => {
    expect(lastFactOnOrBeforePlanningYear(refs, 2025)).toEqual({ year: 2025, month: 12 });
    expect(lastFactOnOrBeforePlanningYear(refs, 2026)).toEqual({ year: 2026, month: 3 });
    expect(lastFactOnOrBeforePlanningYear(refs, 2024)).toBeNull();
  });

  it('uses January of planning year as cumulative_start', () => {
    expect(cumulativeStartForPlanningYear(2026)).toEqual({ year: 2026, month: 1 });
  });

  it('clamps Slope as-of away from plan months after Dec(planning year)', () => {
    expect(
      slopeAsOfForPlanningYear(refs, 2025, { year: 2026, month: 1 }),
    ).toEqual({ year: 2025, month: 12 });
    expect(
      slopeAsOfForPlanningYear(refs, 2025, { year: 2025, month: 6 }),
    ).toEqual({ year: 2025, month: 6 });
    expect(slopeAsOfForPlanningYear(refs, 2025, null)).toEqual({
      year: 2025,
      month: 12,
    });
  });
});
