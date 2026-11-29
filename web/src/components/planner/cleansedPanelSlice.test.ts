import { describe, expect, it } from 'vitest';

import { defaultPipelineConfig } from '../../schemas/api';
import type { SanitizedPanel } from '../../schemas/sanitizedPanel';
import { summarizeCleansedPanelSlice } from './cleansedPanelSlice';

const panel: SanitizedPanel = {
  period_start: '2025-01-01',
  period_end: '2025-12-01',
  echo_config: defaultPipelineConfig,
  reference_year: 2025,
  reference_month: 12,
  row_count: 2,
  rows: [
    { store_id: 10, year: 2025, month: 11, five_percent: 70, survey_volume: 100 },
    { store_id: 20, year: 2025, month: 12, five_percent: 68, survey_volume: 90 },
  ],
};

describe('summarizeCleansedPanelSlice', () => {
  it('returns null for missing or empty panel', () => {
    expect(summarizeCleansedPanelSlice(null)).toBeNull();
    expect(
      summarizeCleansedPanelSlice({ ...panel, row_count: 0, rows: [] }),
    ).toBeNull();
  });

  it('summarizes stores, rows, periods, and a stable fingerprint', () => {
    const summary = summarizeCleansedPanelSlice(panel);
    expect(summary).toEqual({
      fingerprint: '2|2025-01-01|2025-12-01|2025-12|2',
      rowCount: 2,
      storeCount: 2,
      periodStart: '2025-01-01',
      periodEnd: '2025-12-01',
      lastFactLabel: '2025-12',
    });
  });

  it('changes fingerprint when last fact advances', () => {
    const next = summarizeCleansedPanelSlice({
      ...panel,
      row_count: 3,
      rows: [
        ...panel.rows,
        { store_id: 10, year: 2026, month: 1, five_percent: 71, survey_volume: 100 },
      ],
    });
    expect(next?.lastFactLabel).toBe('2026-01');
    expect(next?.fingerprint).not.toBe(summarizeCleansedPanelSlice(panel)?.fingerprint);
  });

  it('falls back period span to fact months when panel period_* is open/null', () => {
    const openEnd = summarizeCleansedPanelSlice({ ...panel, period_end: null });
    expect(openEnd?.periodStart).toBe('2025-01-01');
    expect(openEnd?.periodEnd).toBe('2025-12');
    expect(openEnd?.fingerprint).toBe('2|2025-01-01||2025-12|2');

    const openBoth = summarizeCleansedPanelSlice({
      ...panel,
      period_start: null,
      period_end: null,
    });
    expect(openBoth?.periodStart).toBe('2025-11');
    expect(openBoth?.periodEnd).toBe('2025-12');
    expect(openBoth?.fingerprint).toBe('2|||2025-12|2');
  });
});
