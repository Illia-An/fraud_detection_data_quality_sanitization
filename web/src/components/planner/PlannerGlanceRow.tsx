import { Box } from '@mui/material';

import { useT } from '../../i18n';
import type { ProcessResponse } from '../../schemas/api';
import type { DirectedPlan } from '../../schemas/metricScore';
import type { PlanMonitoringInsights } from '../../schemas/planMonitoring';
import type { SanitizedPanel } from '../../schemas/sanitizedPanel';
import type { ActiveAnswer } from './activeAnswer';
import { PlannerActiveAnswer } from './PlannerActiveAnswer';
import { PlannerContextStrip } from './PlannerContextStrip';
import { PlannerStoreInspectActions } from './PlannerStoreInspectActions';
import { SimulationSummaryKpis } from './SimulationSummaryKpis';

interface PlannerGlanceRowProps {
  activeAnswer: ActiveAnswer | null;
  hasUndo: boolean;
  onUndo: () => void;
  panel: SanitizedPanel | null;
  processResult: ProcessResponse | null;
  baselineReady: boolean;
  draftPlan: DirectedPlan;
  horizonMonths: number;
  monitoring: PlanMonitoringInsights | null;
  unreachableCount: number;
  inspectDisabled: boolean;
  onUnreachableClick: () => void;
  onInspectClick: () => void;
}

export function PlannerGlanceRow({
  activeAnswer,
  hasUndo,
  onUndo,
  panel,
  processResult,
  baselineReady,
  draftPlan,
  horizonMonths,
  monitoring,
  unreachableCount,
  inspectDisabled,
  onUnreachableClick,
  onInspectClick,
}: PlannerGlanceRowProps) {
  const t = useT();

  return (
    <Box
      data-testid="planner-glance-row"
      role="region"
      aria-label={t('planner.strip.aria')}
      sx={{
        flexShrink: 0,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 0.75,
        width: '100%',
        overflowX: { md: 'auto' },
      }}
    >
      {activeAnswer || hasUndo ? (
        <PlannerActiveAnswer
          activeAnswer={activeAnswer}
          hasUndo={hasUndo}
          onUndo={onUndo}
        />
      ) : null}
      <PlannerContextStrip
        panel={panel}
        processResult={processResult}
        baselineReady={baselineReady}
        draftPlan={draftPlan}
        horizonMonths={horizonMonths}
      />
      <SimulationSummaryKpis
        draftPlan={draftPlan}
        monitoring={monitoring}
        horizonMonths={horizonMonths}
      />
      <PlannerStoreInspectActions
        unreachableCount={unreachableCount}
        inspectDisabled={inspectDisabled}
        onUnreachableClick={onUnreachableClick}
        onInspectClick={onInspectClick}
      />
    </Box>
  );
}
