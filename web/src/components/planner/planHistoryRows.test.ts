import { describe, expect, it } from 'vitest';

import { buildPlanHistoryRows } from './planHistoryRows';

describe('buildPlanHistoryRows', () => {
  it('returns empty without panel', () => {
    expect(buildPlanHistoryRows(null, 2025, 6)).toEqual([]);
  });

  it('keeps scores up to reference and sorts chronologically', () => {
    const rows = buildPlanHistoryRows(
      {
        rows: [
          { store_id: 2, year: 2025, month: 2, five_percent: 71 },
          { store_id: 1, year: 2025, month: 3, five_percent: 70 },
          { store_id: 1, year: 2025, month: 1, five_percent: 68 },
          { store_id: 1, year: 2025, month: 7, five_percent: 80 },
        ],
      },
      2025,
      3,
    );
    expect(rows).toEqual([
      { store_id: 1, year: 2025, month: 1, five_percent: 68 },
      { store_id: 1, year: 2025, month: 3, five_percent: 70 },
      { store_id: 2, year: 2025, month: 2, five_percent: 71 },
    ]);
  });
});
