/** Decide when Slope can re-sim after cleansed facts change (SPEC-M003). */

import type { SanitizedPanel } from '../../schemas/sanitizedPanel';
import { panelToSimulationFacts } from './panelToSimulationFacts';

export interface ResimAsOf {
  year: number;
  month: number;
}

export interface ResolveResimAsOfArgs {
  asOfYear: number | null;
  asOfMonth: number | null;
  draftFirst?: ResimAsOf | null;
  derivedFact?: ResimAsOf | null;
  effective?: ResimAsOf | null;
}

/** Prefer monitoring as-of, then draft trajectory start, then last fact / effective. */
export function resolveResimAsOf(args: ResolveResimAsOfArgs): ResimAsOf | null {
  if (args.asOfYear != null && args.asOfMonth != null) {
    return { year: args.asOfYear, month: args.asOfMonth };
  }
  if (args.draftFirst != null) {
    return args.draftFirst;
  }
  if (args.derivedFact != null) {
    return args.derivedFact;
  }
  if (args.effective != null) {
    return args.effective;
  }
  return null;
}

export function canResimulateSlope(opts: {
  panel: SanitizedPanel | null;
  networkTarget: number;
  asOf: ResimAsOf | null;
  /** Need a prior Run/Save context — cold page should not hit /simulation. */
  hasPlanContext: boolean;
}): boolean {
  if (!opts.hasPlanContext) {
    return false;
  }
  if (opts.panel == null || opts.asOf == null) {
    return false;
  }
  if (!(opts.networkTarget > 0)) {
    return false;
  }
  return panelToSimulationFacts(opts.panel).length > 0;
}
