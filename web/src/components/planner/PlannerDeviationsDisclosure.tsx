/** Period deviations + store×month targets + gap drivers (SPEC-M005 / M007). */

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Stack,
  TextField,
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
  /**
   * Heatmap cells (S1–S4 history-cum when Slope is live). Defaults to `plan`.
   * Period table + gap drivers stay on `plan` / `months` (At-risk grain).
   */
  heatmapPlan?: DirectedPlan;
  panel: MetricScorePanel;
  months: ChainMonthCompare[];
  asOfYear: number;
  asOfMonth: number;
  bandPp?: number;
  onInspect: (storeId: number) => void;
  /** Planning year for goals-table filter chrome (KPI is always Q10012). */
  planningYear?: number;
}

export function PlannerDeviationsDisclosure({
  plan,
  heatmapPlan,
  panel,
  months,
  asOfYear,
  asOfMonth,
  bandPp = 0,
  onInspect,
  planningYear,
}: PlannerDeviationsDisclosureProps) {
  const t = useT();
  const [storeQuery, setStoreQuery] = useState('');
  const [driverYear, setDriverYear] = useState<number | null>(null);
  const [driverMonth, setDriverMonth] = useState<number | null>(null);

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

  const yearLabel = planningYear ?? asOfYear;
  const heatmapSource = heatmapPlan ?? plan;
  const filteredHeatmapPlan = useMemo(() => {
    const q = storeQuery.trim();
    if (q === '') {
      return heatmapSource;
    }
    return {
      ...heatmapSource,
      projections: heatmapSource.projections.filter((p) =>
        String(p.store_id).includes(q),
      ),
    };
  }, [heatmapSource, storeQuery]);
  return (
    <Accordion
      disableGutters
      elevation={0}
      defaultExpanded
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        height: '100%',
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        '&:before': { display: 'none' },
        '&.Mui-expanded': { margin: 0 },
        '& .MuiCollapse-root': {
          flex: 1,
          minHeight: 0,
          display: 'flex !important',
          flexDirection: 'column',
          // Expanded Collapse sets height:auto and grows with content — pin to flex slot.
          '&.MuiCollapse-entered': {
            height: '100% !important',
            overflow: 'hidden',
          },
        },
        '& .MuiCollapse-wrapper, & .MuiCollapse-wrapperInner': {
          flex: 1,
          minHeight: 0,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
      data-testid="planner-deviations-disclosure"
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{ minHeight: 32, flexShrink: 0 }}
      >
        <Typography variant="caption" fontWeight={600}>
          {t('planner.deviations.disclosure')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails
        sx={{
          pt: 0,
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Stack spacing={1.5} sx={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
          <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
            {t('planner.deviations.periodHint')}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
            {t('planner.drivers.hint')}
          </Typography>
          <Box sx={{ flexShrink: 0 }}>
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
          </Box>
          {drivers != null ? (
            <Box
              data-testid="planner-gap-drivers"
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                px: 1,
                py: 0.75,
                flexShrink: 0,
                maxHeight: 160,
                overflow: 'auto',
              }}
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
          <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ flexShrink: 0 }}>
            {t('planner.deviations.matrixTitle')}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
            {t('planner.deviations.matrixHint')}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            flexWrap="wrap"
            useFlexGap
            alignItems="center"
            data-testid="planner-goals-filters"
            sx={{ flexShrink: 0 }}
          >
            <Chip size="small" label={t('planner.deviations.filterKpi', { kpi: 'Q10012' })} />
            <Chip
              size="small"
              color="primary"
              variant="outlined"
              label={t('planner.deviations.filterYear', { year: String(yearLabel) })}
            />
            <TextField
              size="small"
              label={t('planner.deviations.filterStore')}
              value={storeQuery}
              onChange={(e) => setStoreQuery(e.target.value)}
              helperText={t('planner.deviations.filterStoreHint')}
              inputProps={{ 'data-testid': 'planner-goals-store-filter' }}
              sx={{ minWidth: 160, flex: '1 1 160px' }}
            />
          </Stack>
          <Box
            sx={{
              flex: 1,
              minHeight: 0,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <ProjectionHeatmap plan={filteredHeatmapPlan} />
          </Box>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
