/** Period deviations + store×month targets + gap drivers (SPEC-M005 / M007). */

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Stack,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';

import { ChainPlanDashboard } from '../ChainPlanDashboard';
import { ProjectionHeatmap } from '../ProjectionHeatmap';
import { useT } from '../../i18n';
import type { DirectedPlan, MetricScorePanel } from '../../schemas/metricScore';
import { periodLabel } from '../../schemas/plan';
import type { ChainMonthCompare } from '../../schemas/planMonitoring';
import { formatSlopeMonthHeaders } from './slopeAxisFormat';
import { networkGapDriversForMonth } from './networkGapDrivers';

export interface PlannerDeviationsDisclosureProps {
  plan: DirectedPlan;
  panel: MetricScorePanel;
  months: ChainMonthCompare[];
  asOfYear: number;
  asOfMonth: number;
  bandPp?: number;
  onInspect: (storeId: number) => void;
}

export function PlannerDeviationsDisclosure({
  plan,
  panel,
  months,
  asOfYear,
  asOfMonth,
  bandPp = 0,
  onInspect,
}: PlannerDeviationsDisclosureProps) {
  const t = useT();
  const [selectedStoreIds, setSelectedStoreIds] = useState<number[]>([]);
  const [driverYear, setDriverYear] = useState<number | null>(null);
  const [driverMonth, setDriverMonth] = useState<number | null>(null);

  const toggleStore = (storeId: number) => {
    setSelectedStoreIds((prev) =>
      prev.includes(storeId) ? prev.filter((id) => id !== storeId) : [...prev, storeId],
    );
  };

  const drivers = useMemo(() => {
    if (driverYear == null || driverMonth == null) {
      return null;
    }
    return networkGapDriversForMonth(plan, panel, driverYear, driverMonth, {
      topN: 10,
      bandPp,
    });
  }, [plan, panel, driverYear, driverMonth, bandPp]);

  const driverMonthLabel =
    driverYear != null && driverMonth != null
      ? formatSlopeMonthHeaders([{ year: driverYear, month: driverMonth }])[0]
      : '';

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
          <Typography variant="caption" color="text.secondary">
            {t('planner.drivers.hint')}
          </Typography>
          <ChainPlanDashboard
            months={months}
            referenceLabel={periodLabel(asOfYear, asOfMonth)}
            target={plan.target}
            onSelectMonth={(year, month) => {
              setDriverYear(year);
              setDriverMonth(month);
            }}
            selectedYear={driverYear}
            selectedMonth={driverMonth}
          />
          {drivers != null ? (
            <Box
              data-testid="planner-gap-drivers"
              sx={{ border: 1, borderColor: 'divider', borderRadius: 1, px: 1, py: 0.75 }}
            >
              <Typography variant="caption" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                {t('planner.drivers.title', { month: driverMonthLabel })}
              </Typography>
              {drivers.networkDelta != null ? (
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.75 }}>
                  {t('planner.drivers.networkDelta', {
                    delta: `${drivers.networkDelta > 0 ? '+' : ''}${drivers.networkDelta.toFixed(2)}`,
                  })}
                </Typography>
              ) : null}
              {drivers.emptyReason === 'no_actual' ? (
                <Typography variant="caption" color="text.secondary" data-testid="planner-gap-drivers-empty">
                  {t('planner.drivers.emptyNoActual')}
                </Typography>
              ) : null}
              {drivers.emptyReason === 'on_plan' ? (
                <Typography variant="caption" color="text.secondary" data-testid="planner-gap-drivers-empty">
                  {t('planner.drivers.emptyOnPlan')}
                </Typography>
              ) : null}
              {drivers.emptyReason == null ? (
                <Stack spacing={0.5} data-testid="planner-gap-drivers-list">
                  {drivers.drivers.map((row) => (
                    <Stack
                      key={row.store_id}
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      justifyContent="space-between"
                      data-testid={`planner-gap-driver-${row.store_id}`}
                    >
                      <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                        #{row.store_id}
                        {' · '}
                        {row.contributionPp != null
                          ? `${row.contributionPp > 0 ? '+' : ''}${row.contributionPp.toFixed(2)} pp`
                          : '—'}
                      </Typography>
                      <Button
                        size="small"
                        onClick={() => onInspect(row.store_id)}
                        data-testid={`planner-gap-driver-inspect-${row.store_id}`}
                      >
                        {t('planner.atRisk.inspect')}
                      </Button>
                    </Stack>
                  ))}
                </Stack>
              ) : null}
            </Box>
          ) : null}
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
