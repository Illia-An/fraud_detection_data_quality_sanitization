import { FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography } from '@mui/material';

import { useT } from '../../i18n';
import { periodLabel } from '../../schemas/plan';
import { FIGMA_FONT_MONO } from './figmaPlannerLayout';
import type { YearMonthRef } from './planningYear';

interface PlannerGoalControlsProps {
  baselineReady: boolean;
  targetText: string;
  planningYears: number[];
  planningYear: number;
  derivedFact: YearMonthRef | null;
  currentChain: number | null;
  onTargetChange: (value: string) => void;
  onTargetBlur: () => void;
  onPlanningYearChange: (year: number) => void;
}

export function PlannerGoalControls({
  baselineReady,
  targetText,
  planningYears,
  planningYear,
  derivedFact,
  currentChain,
  onTargetChange,
  onTargetBlur,
  onPlanningYearChange,
}: PlannerGoalControlsProps) {
  const t = useT();

  return (
    <Stack spacing={1}>
      <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 0.8 }}>
        {t('planner.section.goalTime')}
      </Typography>
      <TextField
        label={t('planner.target')}
        type="text"
        size="small"
        fullWidth
        value={targetText}
        disabled={!baselineReady}
        onChange={(e) => onTargetChange(e.target.value)}
        onBlur={onTargetBlur}
        inputProps={{
          inputMode: 'decimal',
          'aria-label': t('planner.target'),
          style: { fontFamily: FIGMA_FONT_MONO, textAlign: 'right' },
        }}
        helperText={t('planner.targetHint')}
      />
      <FormControl
        fullWidth
        size="small"
        disabled={!baselineReady || planningYears.length === 0}
      >
        <InputLabel id="planning-year-label">{t('planner.planningYear')}</InputLabel>
        <Select
          labelId="planning-year-label"
          label={t('planner.planningYear')}
          value={planningYears.includes(planningYear) ? planningYear : ''}
          onChange={(event) => onPlanningYearChange(Number(event.target.value))}
          inputProps={{ 'data-testid': 'planner-planning-year' }}
          data-testid="planner-planning-year-select"
        >
          {planningYears.map((year) => (
            <MenuItem key={year} value={year}>
              {year}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <Stack
        direction="row"
        spacing={1}
        alignItems="baseline"
        justifyContent="space-between"
        flexWrap="wrap"
        useFlexGap
      >
        <Typography variant="caption" color="text.secondary" sx={{ flex: '1 1 8rem' }}>
          {t('planner.planningYearHint', {
            lastFact: derivedFact ? periodLabel(derivedFact.year, derivedFact.month) : '—',
          })}
        </Typography>
        <Typography
          variant="body2"
          data-testid="planner-current-chain"
          sx={{
            fontFamily: FIGMA_FONT_MONO,
            fontVariantNumeric: 'tabular-nums',
            flexShrink: 0,
          }}
        >
          {t('planner.current')}{' '}
          <strong>{currentChain == null ? '—' : `${currentChain.toFixed(2)}%`}</strong>
        </Typography>
      </Stack>
    </Stack>
  );
}
