import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import { useT } from '../../i18n';
import { periodLabel, type PlanParams } from '../../schemas/plan';
import {
  FIGMA_CONTROLS_FIELD_GAP_PX,
  FIGMA_FONT_MONO,
} from './figmaPlannerLayout';
import type { PeriodRef } from './plannerBaseline';
import type { PlannerGoalDrafts } from './usePlannerGoalDrafts';

interface PlannerAdvancedControlsProps {
  baselineReady: boolean;
  refs: PeriodRef[];
  effectiveYear: number | null;
  effectiveMonth: number | null;
  onReferenceChange: (value: string) => void;
  horizonText: PlannerGoalDrafts['horizonText'];
  onHorizonChange: PlannerGoalDrafts['onHorizonChange'];
  onHorizonBlur: PlannerGoalDrafts['onHorizonBlur'];
  params: PlanParams;
  onMaxMonthlyImproveChange: (value: string) => void;
  onPriorityPowerChange: (value: string) => void;
  onTrajectoryChange: (value: string) => void;
  onAllocationModeChange: (value: string) => void;
  onTrajectoryPowerChange: (value: string) => void;
  onGrowthFactorChange: (value: string) => void;
}

export function PlannerAdvancedControls({
  baselineReady,
  refs,
  effectiveYear,
  effectiveMonth,
  onReferenceChange,
  horizonText,
  onHorizonChange,
  onHorizonBlur,
  params,
  onMaxMonthlyImproveChange,
  onPriorityPowerChange,
  onTrajectoryChange,
  onAllocationModeChange,
  onTrajectoryPowerChange,
  onGrowthFactorChange,
}: PlannerAdvancedControlsProps) {
  const t = useT();

  return (
    <Accordion
      disableGutters
      elevation={0}
      defaultExpanded={false}
      sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}
      data-testid="planner-advanced-controls"
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ minHeight: 32 }}>
        <Typography variant="caption" fontWeight={600}>
          {t('planner.section.advancedControls')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Stack spacing={1.25}>
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ letterSpacing: 0.8 }}
          >
            {t('planner.section.allocator')}
          </Typography>
          <FormControl fullWidth size="small" disabled={!baselineReady || refs.length === 0}>
            <InputLabel id="ref-period-label">{t('planner.referenceMonth')}</InputLabel>
            <Select
              labelId="ref-period-label"
              label={t('planner.referenceMonth')}
              value={
                effectiveYear != null &&
                effectiveMonth != null &&
                refs.some(
                  (ref) => ref.year === effectiveYear && ref.month === effectiveMonth,
                )
                  ? periodLabel(effectiveYear, effectiveMonth)
                  : ''
              }
              onChange={(event) => onReferenceChange(event.target.value)}
              data-testid="planner-reference-month-advanced"
            >
              {refs.map((ref) => (
                <MenuItem
                  key={periodLabel(ref.year, ref.month)}
                  value={periodLabel(ref.year, ref.month)}
                >
                  {periodLabel(ref.year, ref.month)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography variant="caption" color="text.secondary">
            {t('planner.referenceMonthAdvancedHint')}
          </Typography>
          <TextField
            label={t('planner.horizon')}
            type="text"
            size="small"
            fullWidth
            value={horizonText}
            disabled={!baselineReady}
            onChange={(e) => onHorizonChange(e.target.value)}
            onBlur={onHorizonBlur}
            inputProps={{
              inputMode: 'numeric',
              'aria-label': t('planner.horizon'),
              'data-testid': 'planner-horizon-advanced',
              style: { fontFamily: FIGMA_FONT_MONO, textAlign: 'right' },
            }}
            helperText={t('planner.horizonHint')}
          />
          <Stack direction="row" spacing={`${FIGMA_CONTROLS_FIELD_GAP_PX}px`}>
            <TextField
              label={t('planner.maxMonthly')}
              type="number"
              size="small"
              fullWidth
              value={params.max_monthly_improve}
              disabled={!baselineReady}
              onChange={(e) => onMaxMonthlyImproveChange(e.target.value)}
              inputProps={{
                min: 0.01,
                step: 0.1,
                style: { fontFamily: FIGMA_FONT_MONO, textAlign: 'right' },
              }}
            />
            <TextField
              label={t('planner.priorityPower')}
              type="number"
              size="small"
              fullWidth
              value={params.priority_power}
              disabled={!baselineReady}
              onChange={(e) => onPriorityPowerChange(e.target.value)}
              inputProps={{
                min: 0.1,
                step: 0.1,
                style: { fontFamily: FIGMA_FONT_MONO, textAlign: 'right' },
              }}
            />
          </Stack>
          <FormControl fullWidth size="small" disabled={!baselineReady}>
            <InputLabel id="traj-label">{t('planner.trajectory')}</InputLabel>
            <Select
              labelId="traj-label"
              label={t('planner.trajectory')}
              value={params.trajectory}
              onChange={(e) => onTrajectoryChange(e.target.value)}
            >
              <MenuItem value="uniform">{t('planner.traj.uniform')}</MenuItem>
              <MenuItem value="front_loaded">{t('planner.traj.front')}</MenuItem>
              <MenuItem value="accelerated">{t('planner.traj.accel')}</MenuItem>
            </Select>
          </FormControl>
          <FormControl
            fullWidth
            size="small"
            disabled={!baselineReady}
            data-testid="planner-allocation-mode"
          >
            <InputLabel id="alloc-mode-label">{t('planner.allocationMode')}</InputLabel>
            <Select
              labelId="alloc-mode-label"
              label={t('planner.allocationMode')}
              value={params.allocation_mode}
              onChange={(e) => onAllocationModeChange(e.target.value)}
            >
              <MenuItem value="historical">{t('planner.allocationMode.historical')}</MenuItem>
              <MenuItem value="linear">{t('planner.allocationMode.linear')}</MenuItem>
            </Select>
          </FormControl>
          <Typography variant="caption" color="text.secondary">
            {t('planner.allocationModeHint')}
          </Typography>
          <Accordion
            disableGutters
            elevation={0}
            defaultExpanded={false}
            sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="caption" fontWeight={600}>
                {t('planner.advanced')}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={1.25}>
                <TextField
                  label={t('planner.trajPower')}
                  type="number"
                  size="small"
                  value={params.trajectory_power}
                  disabled={!baselineReady || params.trajectory === 'uniform'}
                  onChange={(e) => onTrajectoryPowerChange(e.target.value)}
                  inputProps={{
                    min: 0.1,
                    step: 0.1,
                    style: { fontFamily: FIGMA_FONT_MONO, textAlign: 'right' },
                  }}
                />
                <TextField
                  label={t('planner.growthFactor')}
                  type="number"
                  size="small"
                  value={params.growth_factor}
                  disabled={!baselineReady}
                  onChange={(e) => onGrowthFactorChange(e.target.value)}
                  inputProps={{
                    min: 0,
                    max: 1,
                    step: 0.1,
                    style: { fontFamily: FIGMA_FONT_MONO, textAlign: 'right' },
                  }}
                />
              </Stack>
            </AccordionDetails>
          </Accordion>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
