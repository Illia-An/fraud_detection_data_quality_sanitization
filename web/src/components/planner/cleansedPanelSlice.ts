/** Fingerprint + summary for cleansed Sanitization → Planner handoff (SPEC-M001). */

import type { SanitizedPanel } from '../../schemas/sanitizedPanel';

export interface CleansedPanelSliceSummary {
  /** Stable key for “did the panel change?” detection. */
  fingerprint: string;
  rowCount: number;
  storeCount: number;
  periodStart: string | null;
  periodEnd: string | null;
  /** Last month present in rows (YYYY-MM), if any. */
  lastFactLabel: string | null;
}

function padMonth(month: number): string {
  return String(month).padStart(2, '0');
}

/**
 * Summarize a cleansed panel for Refresh UX. Facts must already be cleansed
 * (`buildSanitizedPanelFromProcess`); this does not invent scores.
 */
export function summarizeCleansedPanelSlice(
  panel: SanitizedPanel | null,
): CleansedPanelSliceSummary | null {
  if (panel == null || panel.row_count === 0 || panel.rows.length === 0) {
    return null;
  }
  const storeIds = new Set(panel.rows.map((r) => r.store_id));
  let first = panel.rows[0]!;
  let last = panel.rows[0]!;
  for (const row of panel.rows) {
    if (row.year < first.year || (row.year === first.year && row.month < first.month)) {
      first = row;
    }
    if (row.year > last.year || (row.year === last.year && row.month > last.month)) {
      last = row;
    }
  }
  const firstFactLabel = `${first.year}-${padMonth(first.month)}`;
  const lastFactLabel = `${last.year}-${padMonth(last.month)}`;
  const fingerprint = [
    panel.row_count,
    panel.period_start ?? '',
    panel.period_end ?? '',
    lastFactLabel,
    storeIds.size,
  ].join('|');
  return {
    fingerprint,
    rowCount: panel.row_count,
    storeCount: storeIds.size,
    // Meta period_* may be null on open windows — fall back to fact span (no "…").
    periodStart: panel.period_start ?? firstFactLabel,
    periodEnd: panel.period_end ?? lastFactLabel,
    lastFactLabel,
  };
}
