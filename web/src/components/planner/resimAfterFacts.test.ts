import { describe, expect, it } from 'vitest';

import { defaultPipelineConfig } from '../../schemas/api';
import type { SanitizedPanel } from '../../schemas/sanitizedPanel';
import { canResimulateSlope, resolveResimAsOf } from './resimAfterFacts';

const panel: SanitizedPanel = {
  period_start: '2025-01-01',
  period_end: null,
  echo_config: defaultPipelineConfig,
  reference_year: 2025,
  reference_month: 12,
  row_count: 1,
  rows: [
    { store_id: 10, year: 2025, month: 12, five_percent: 70, survey_volume: 100 },
  ],
};

describe('resolveResimAsOf', () => {
  it('prefers explicit monitoring as-of', () => {
    expect(
      resolveResimAsOf({
        asOfYear: 2025,
        asOfMonth: 11,
        draftFirst: { year: 2025, month: 4 },
        derivedFact: { year: 2025, month: 12 },
      }),
    ).toEqual({ year: 2025, month: 11 });
  });

  it('falls back through draft → derived → effective', () => {
    expect(
      resolveResimAsOf({
        asOfYear: null,
        asOfMonth: null,
        draftFirst: { year: 2025, month: 4 },
      }),
    ).toEqual({ year: 2025, month: 4 });
    expect(
      resolveResimAsOf({
        asOfYear: null,
        asOfMonth: null,
        derivedFact: { year: 2025, month: 12 },
      }),
    ).toEqual({ year: 2025, month: 12 });
  });
});

describe('canResimulateSlope', () => {
  it('requires plan context, panel facts, as-of, and positive target', () => {
    expect(
      canResimulateSlope({
        panel,
        networkTarget: 75,
        asOf: { year: 2025, month: 12 },
        hasPlanContext: true,
      }),
    ).toBe(true);
    expect(
      canResimulateSlope({
        panel,
        networkTarget: 75,
        asOf: { year: 2025, month: 12 },
        hasPlanContext: false,
      }),
    ).toBe(false);
    expect(
      canResimulateSlope({
        panel: null,
        networkTarget: 75,
        asOf: { year: 2025, month: 12 },
        hasPlanContext: true,
      }),
    ).toBe(false);
    expect(
      canResimulateSlope({
        panel,
        networkTarget: 75,
        asOf: null,
        hasPlanContext: true,
      }),
    ).toBe(false);
    expect(
      canResimulateSlope({
        panel,
        networkTarget: 0,
        asOf: { year: 2025, month: 12 },
        hasPlanContext: true,
      }),
    ).toBe(false);
  });
});
