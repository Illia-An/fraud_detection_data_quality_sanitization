import { Alert, Box, Button, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

import { useT } from '../../i18n';
import type { DirectedPlan, MetricScorePanel } from '../../schemas/metricScore';
import { periodLabel } from '../../schemas/plan';
import {
  asOfLacksPanelFacts,
  lastFactPeriodFromInsights,
  type PlanMonitoringInsights,
} from '../../schemas/planMonitoring';
import { AtRiskExceptionPanel } from './AtRiskExceptionPanel';
import { AtRiskFilterBar } from './AtRiskFilterBar';
import { AtRiskPathPanel } from './AtRiskPathPanel';
import { AtRiskRecommendationsPanel } from './AtRiskRecommendationsPanel';
import type { StoreBaselineRow } from './atRiskRowMetrics';
import { PlannerDeviationsDisclosure } from './PlannerDeviationsDisclosure';
import { useAtRiskWorkbench } from './useAtRiskWorkbench';
import type { UnreachableHint } from '../../schemas/cumulativePlan';

export interface AtRiskPanelsSectionProps {
  plan: DirectedPlan;
  /**
   * Store×month heatmap grain (S1–S4 history-cum). Defaults to `plan`.
   * At-risk triage stays on solver `monthly_target` via `plan` + insights.
   */
  heatmapPlan?: DirectedPlan;
  /** Kept for API parity with the old table; unused in the panels. */
  approvedPlan?: DirectedPlan | null;
  baselineRows: StoreBaselineRow[];
  panel: MetricScorePanel;
  insights: PlanMonitoringInsights;
  asOfOptions: { year: number; month: number }[];
  onAsOfChange: (year: number, month: number) => void;
  onInspect: (storeId: number) => void;
  inspectOnboardingId?: string;
  unreachableStoreIds?: ReadonlySet<number>;
  unreachableHints?: readonly UnreachableHint[];
  onApplyLiftBehind?: () => void;
  onApplyUnreachable?: (storeId: number) => void;
  liftBehindDisabled?: boolean;
  planningYear?: number;
  eoyForecast?: number | null;
  networkTarget?: number | null;
  /** Optional banner above the filter bar (e.g. slope pending). */
  pendingBanner?: ReactNode;
  /** Root anchors for onboarding / page tests. */
  testId?: string;
  onboardingId?: string;
}

/**
 * Full-viewport At-risk screen: filters + Exception (50%) + Store mix | AI chat (50%).
 * Parent should give this a definite height (second monitor screen).
 */
export function AtRiskPanelsSection({
  plan,
  heatmapPlan,
  baselineRows,
  panel,
  insights,
  asOfOptions,
  onAsOfChange,
  onInspect,
  inspectOnboardingId = 'planner-inspect',
  unreachableStoreIds,
  unreachableHints = [],
  onApplyLiftBehind,
  onApplyUnreachable,
  liftBehindDisabled = false,
  planningYear,
  eoyForecast = null,
  networkTarget = null,
  pendingBanner,
  testId = 'atrisk-exception-table',
  onboardingId = 'planner-at-risk',
}: AtRiskPanelsSectionProps) {
  const t = useT();
  const unit = plan.unit;
  const asOfValue = periodLabel(insights.as_of_year, insights.as_of_month);
  const workbench = useAtRiskWorkbench({ plan, panel, insights, baselineRows });
  const noFactsForAsOf = asOfLacksPanelFacts(insights);
  const lastFactPeriod = noFactsForAsOf ? lastFactPeriodFromInsights(insights) : null;
  const lastFactLabel = lastFactPeriod
    ? periodLabel(lastFactPeriod.year, lastFactPeriod.month)
    : null;
  const canJumpToLastFact =
    lastFactPeriod != null &&
    (lastFactPeriod.year !== insights.as_of_year ||
      lastFactPeriod.month !== insights.as_of_month);

  return (
    <Stack
      data-testid={testId}
      data-onboarding={onboardingId}
      spacing={0}
      sx={{
        width: '100%',
        height: 'auto',
        minHeight: { md: '100%' },
        boxSizing: 'border-box',
      }}
    >
      {/* Page 1 — At-risk triage (one analytics viewport). */}
      <Stack
        spacing={0.75}
        sx={{
          width: '100%',
          minHeight: { xs: 360, md: '100cqh' },
          height: { md: '100cqh' },
          boxSizing: 'border-box',
          py: 0.5,
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {pendingBanner}
        {noFactsForAsOf ? (
          <Alert
            severity="warning"
            sx={{ py: 0.25, flexShrink: 0, '& .MuiAlert-message': { py: 0.25, width: '100%' } }}
            data-testid="atrisk-no-facts-as-of-banner"
            action={
              canJumpToLastFact && lastFactPeriod != null && lastFactLabel != null ? (
                <Button
                  color="inherit"
                  size="small"
                  data-testid="atrisk-use-last-fact"
                  onClick={() => onAsOfChange(lastFactPeriod.year, lastFactPeriod.month)}
                  sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                >
                  {t('planner.atRisk.useLastFact', { lastFact: lastFactLabel })}
                </Button>
              ) : undefined
            }
          >
            {lastFactLabel != null
              ? t('planner.atRisk.noFactsForAsOfWithLast', {
                  asOf: asOfValue,
                  lastFact: lastFactLabel,
                })
              : t('planner.atRisk.noFactsForAsOf', { asOf: asOfValue })}
          </Alert>
        ) : null}
        <AtRiskFilterBar
          filter={workbench.filter}
          onFilterChange={workbench.setFilter}
          behindCount={workbench.behindCount}
          aheadCount={workbench.aheadCount}
          allStoresCount={workbench.allStoresCount}
          topSliceCount={workbench.topSliceCount}
          asOfValue={asOfValue}
          asOfOptions={asOfOptions}
          onAsOfChange={onAsOfChange}
        />
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 1,
            alignItems: 'stretch',
            overflow: 'hidden',
          }}
        >
          <AtRiskExceptionPanel
            rows={workbench.rows}
            unit={unit}
            direction={plan.direction}
            onInspect={onInspect}
            inspectOnboardingId={inspectOnboardingId}
            unreachableStoreIds={unreachableStoreIds}
            scrollRef={workbench.exceptionScrollRef}
          />
          <Box
            data-testid="atrisk-right-column"
            sx={{
              flex: { xs: '1 1 auto', md: '1 1 50%' },
              minWidth: 0,
              width: { xs: '100%', md: 'auto' },
              maxWidth: { xs: '100%', md: '50%' },
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              minHeight: 0,
              overflow: 'hidden',
            }}
          >
            <AtRiskPathPanel
              summary={insights.summary}
              onSelectFilter={workbench.setFilter}
            />
            <AtRiskRecommendationsPanel
              insights={insights}
              unreachable={unreachableHints}
              onInspect={onInspect}
              onApplyLiftBehind={onApplyLiftBehind}
              onApplyUnreachable={onApplyUnreachable}
              liftBehindDisabled={liftBehindDisabled}
              eoyForecast={eoyForecast}
              networkTarget={networkTarget}
            />
          </Box>
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ flexShrink: 0, pointerEvents: 'none', fontSize: '0.65rem', lineHeight: 1.2 }}
        >
          {unit === 'min'
            ? t('ttsPlanner.atRisk.footer', { asOf: asOfValue })
            : t('planner.atRisk.footer', { asOf: asOfValue })}
        </Typography>
      </Stack>

      {/* Page 2 — Period deviations + heatmap (one analytics viewport; heatmap scrolls). */}
      {unit !== 'min' ? (
        <Box
          data-testid="planner-screen-deviations"
          sx={{
            width: '100%',
            minHeight: { xs: 420, md: '100cqh' },
            height: { md: '100cqh' },
            boxSizing: 'border-box',
            py: 0.5,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <PlannerDeviationsDisclosure
            plan={plan}
            heatmapPlan={heatmapPlan}
            panel={panel}
            months={insights.months}
            asOfYear={insights.as_of_year}
            asOfMonth={insights.as_of_month}
            bandPp={insights.band_pp}
            onInspect={onInspect}
            planningYear={planningYear ?? insights.as_of_year}
          />
        </Box>
      ) : null}
    </Stack>
  );
}

/** Convenience pending banner for Slope allocate lag. */
export function AtRiskPendingBanner({ message }: { message: string }) {
  return (
    <Alert severity="info" sx={{ py: 0.25 }} data-testid="slope-at-risk-pending-banner">
      {message}
    </Alert>
  );
}
