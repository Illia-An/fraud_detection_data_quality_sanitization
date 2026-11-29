/** Rule-based EOY recommendations (SPEC-M008). */

import type { UnreachableHint } from '../../schemas/cumulativePlan';
import type { PlanMonitoringInsights } from '../../schemas/planMonitoring';

export type EoyRecommendationAction = 'inspect' | 'lift_behind' | 'unreachable' | 'none';

export interface EoyRecommendation {
  id: string;
  kind: 'unreachable' | 'lift_behind' | 'inspect_behind' | 'hold_ahead' | 'status_quo';
  storeId: number | null;
  /** i18n keys — page fills params. */
  titleKey:
    | 'planner.reco.unreachable.title'
    | 'planner.reco.liftBehind.title'
    | 'planner.reco.inspectBehind.title'
    | 'planner.reco.holdAhead.title'
    | 'planner.reco.statusQuo.title';
  bodyKey:
    | 'planner.reco.unreachable.body'
    | 'planner.reco.liftBehind.body'
    | 'planner.reco.inspectBehind.body'
    | 'planner.reco.holdAhead.body'
    | 'planner.reco.statusQuo.body';
  consequenceKey:
    | 'planner.reco.consequence.draft'
    | 'planner.reco.consequence.inspect'
    | 'planner.reco.consequence.version';
  params: Record<string, string | number>;
  applyAction: EoyRecommendationAction;
}

export interface EoyRecommendationContext {
  eoyForecast?: number | null;
  networkTarget?: number | null;
  maxItems?: number;
}

/**
 * Build a short, ordered list of actionable EOY recommendations.
 * Never mutates plan versions — Apply always goes through explicit callbacks.
 */
export function buildEoyRecommendations(
  insights: PlanMonitoringInsights | null | undefined,
  unreachable: readonly UnreachableHint[] = [],
  opts: EoyRecommendationContext = {},
): EoyRecommendation[] {
  const maxItems = opts.maxItems ?? 5;
  const out: EoyRecommendation[] = [];
  if (insights == null) {
    return out;
  }

  if (opts.eoyForecast != null && opts.networkTarget != null) {
    const gap = opts.eoyForecast - opts.networkTarget;
    out.push({
      id: 'status-quo-forecast',
      kind: 'status_quo',
      storeId: null,
      titleKey: 'planner.reco.statusQuo.title',
      bodyKey: 'planner.reco.statusQuo.body',
      consequenceKey: 'planner.reco.consequence.version',
      params: {
        eoy: opts.eoyForecast.toFixed(1),
        target: opts.networkTarget.toFixed(1),
        gap: `${gap > 0 ? '+' : ''}${gap.toFixed(1)}`,
      },
      applyAction: 'none',
    });
  }

  for (const hint of unreachable.slice(0, 2)) {
    out.push({
      id: `unreachable-${hint.store_id}`,
      kind: 'unreachable',
      storeId: hint.store_id,
      titleKey: 'planner.reco.unreachable.title',
      bodyKey: 'planner.reco.unreachable.body',
      consequenceKey: 'planner.reco.consequence.draft',
      params: {
        storeId: hint.store_id,
        implied: hint.implied_target.toFixed(1),
        suggested: hint.suggested_implied_target.toFixed(1),
        impact: hint.network_impact_pp.toFixed(2),
      },
      applyAction: 'unreachable',
    });
  }

  if (insights.summary.behind > 0 && insights.summary.ahead > 0) {
    out.push({
      id: 'lift-behind',
      kind: 'lift_behind',
      storeId: null,
      titleKey: 'planner.reco.liftBehind.title',
      bodyKey: 'planner.reco.liftBehind.body',
      consequenceKey: 'planner.reco.consequence.draft',
      params: {
        behind: insights.summary.behind,
        ahead: insights.summary.ahead,
      },
      applyAction: 'lift_behind',
    });
  }

  const behindStores = insights.stores
    .filter((s) => s.signal === 'behind_plan' && s.deviation != null)
    .sort((a, b) => (a.deviation ?? 0) - (b.deviation ?? 0))
    .slice(0, 2);
  for (const store of behindStores) {
    if (out.some((r) => r.storeId === store.store_id && r.kind === 'unreachable')) {
      continue;
    }
    out.push({
      id: `inspect-behind-${store.store_id}`,
      kind: 'inspect_behind',
      storeId: store.store_id,
      titleKey: 'planner.reco.inspectBehind.title',
      bodyKey: 'planner.reco.inspectBehind.body',
      consequenceKey: 'planner.reco.consequence.inspect',
      params: {
        storeId: store.store_id,
        gap: store.deviation != null ? store.deviation.toFixed(1) : '—',
      },
      applyAction: 'inspect',
    });
  }

  const canRedistribute = insights.summary.behind > 0 && insights.summary.ahead > 0;
  const aheadStores = insights.stores
    .filter((s) => s.signal === 'ahead_of_plan' && s.deviation != null)
    .sort((a, b) => (b.deviation ?? 0) - (a.deviation ?? 0))
    .slice(0, 1);
  for (const store of aheadStores) {
    out.push({
      id: `hold-ahead-${store.store_id}`,
      kind: 'hold_ahead',
      storeId: store.store_id,
      titleKey: 'planner.reco.holdAhead.title',
      bodyKey: 'planner.reco.holdAhead.body',
      consequenceKey: canRedistribute
        ? 'planner.reco.consequence.draft'
        : 'planner.reco.consequence.version',
      params: {
        storeId: store.store_id,
        lead: store.deviation != null ? store.deviation.toFixed(1) : '—',
      },
      applyAction: canRedistribute ? 'lift_behind' : 'none',
    });
  }

  return out.slice(0, Math.max(1, maxItems));
}
