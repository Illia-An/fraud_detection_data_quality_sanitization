/** Build chronological history rows for SPEC-M006 allocation weights. */

import type { MetricScorePanel } from '../../schemas/metricScore';
import { metricScore } from '../../schemas/metricScore';

export interface PlanHistoryRowOut {
  store_id: number;
  year: number;
  month: number;
  five_percent: number;
}

/** Panel scores up to (and including) reference month, oldest → newest. */
export function buildPlanHistoryRows(
  panel: MetricScorePanel | null | undefined,
  referenceYear: number,
  referenceMonth: number,
): PlanHistoryRowOut[] {
  if (panel == null) {
    return [];
  }
  const rows: PlanHistoryRowOut[] = [];
  for (const row of panel.rows) {
    if (row.year > referenceYear) {
      continue;
    }
    if (row.year === referenceYear && row.month > referenceMonth) {
      continue;
    }
    const score = metricScore(row);
    if (score == null || !Number.isFinite(score)) {
      continue;
    }
    rows.push({
      store_id: row.store_id,
      year: row.year,
      month: row.month,
      five_percent: score,
    });
  }
  rows.sort((a, b) => {
    if (a.store_id !== b.store_id) {
      return a.store_id - b.store_id;
    }
    if (a.year !== b.year) {
      return a.year - b.year;
    }
    return a.month - b.month;
  });
  return rows;
}
