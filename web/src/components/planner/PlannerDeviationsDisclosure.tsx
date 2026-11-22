/** Period deviations + store×month targets (SPEC-M005). */

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import { ChainPlanDashboard } from '../ChainPlanDashboard';
import { ProjectionHeatmap } from '../ProjectionHeatmap';
import { useT } from '../../i18n';
import type { DirectedPlan } from '../../schemas/metricScore';
import { periodLabel } from '../../schemas/plan';
import type { ChainMonthCompare } from '../../schemas/planMonitoring';

export interface PlannerDeviationsDisclosureProps {
  plan: DirectedPlan;
  months: ChainMonthCompare[];
  asOfYear: number;
  asOfMonth: number;
}

export function PlannerDeviationsDisclosure({
  plan,
  months,
  asOfYear,
  asOfMonth,
}: PlannerDeviationsDisclosureProps) {
  const t = useT();
  const [selectedStoreIds, setSelectedStoreIds] = useState<number[]>([]);

  const toggleStore = (storeId: number) => {
    setSelectedStoreIds((prev) =>
      prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId],
    );
  };

  return (
    <Accordion
      disableGutters
      elevation={0}
      defaultExpanded={false}
      sx={{ border: 1, borderColor: 'divider', borderRadius: 1, flexShrink: 0 }}
      data-testid="planner-deviations-disclosure"
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ minHeight: 32 }}>
        <Typography variant="caption" fontWeight={600}>
          {t('planner.deviations.disclosure')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>
        <Stack spacing={1.5}>
          <Typography variant="caption" color="text.secondary">
            {t('planner.deviations.periodHint')}
          </Typography>
          <ChainPlanDashboard
            months={months}
            referenceLabel={periodLabel(asOfYear, asOfMonth)}
            target={plan.target}
          />
          <Typography variant="caption" fontWeight={600} color="text.secondary">
            {t('planner.deviations.matrixTitle')}
          </Typography>
          <ProjectionHeatmap
            plan={plan}
            selectedStoreIds={selectedStoreIds}
            onToggleStore={toggleStore}
          />
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
