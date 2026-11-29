import {
  Box,
  ButtonBase,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import { formatSlopeMonthHeaders } from './planner/slopeAxisFormat';
import type { ChainMonthCompare } from '../schemas/planMonitoring';
import { periodLabel } from '../schemas/plan';

interface ChainPlanDashboardProps {
  months: ChainMonthCompare[];
  referenceLabel: string;
  /** Chain target % — shown as a constant row (v4.1 “Target Cap”). */
  target: number;
  /** Click network Δ to open gap drivers (SPEC-M007). */
  onSelectMonth?: (year: number, month: number) => void;
  selectedYear?: number | null;
  selectedMonth?: number | null;
}

function formatPct(value: number | null): string {
  if (value == null || Number.isNaN(value)) {
    return '—';
  }
  return value.toFixed(1);
}

function formatDelta(value: number | null): string {
  if (value == null || Number.isNaN(value)) {
    return '—';
  }
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}`;
}

/** Running equal-weight mean of monthly values (skip nulls for fact series). */
function runningMeans(values: readonly (number | null)[]): (number | null)[] {
  let sum = 0;
  let n = 0;
  return values.map((v) => {
    if (v == null || Number.isNaN(v)) {
      return n === 0 ? null : sum / n;
    }
    sum += v;
    n += 1;
    return sum / n;
  });
}

export function ChainPlanDashboard({
  months,
  referenceLabel,
  target,
  onSelectMonth,
  selectedYear = null,
  selectedMonth = null,
}: ChainPlanDashboardProps) {
  if (months.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary" data-testid="chain-plan-dashboard-empty">
        Waiting for plan months…
      </Typography>
    );
  }

  const headers = formatSlopeMonthHeaders(months);
  const last = months[months.length - 1];
  const gapToTarget = last.estimate - target;
  const monthsWithActual = months.filter((m) => m.actual != null).length;
  const cumPlan = runningMeans(months.map((m) => m.estimate));
  const cumFact = runningMeans(months.map((m) => m.actual));

  return (
    <Stack spacing={1} sx={{ flex: 1, minHeight: 0 }} data-testid="chain-plan-dashboard">
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflow: 'auto',
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
        }}
      >
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Series</TableCell>
              {months.map((month, index) => (
                <TableCell key={periodLabel(month.year, month.month)} align="center">
                  {headers[index]}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Plan</TableCell>
              {months.map((month) => (
                <TableCell
                  key={`e-${periodLabel(month.year, month.month)}`}
                  align="center"
                  sx={{ fontWeight: 600 }}
                >
                  {formatPct(month.estimate)}
                </TableCell>
              ))}
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: 'primary.main' }}>Target</TableCell>
              {months.map((month) => (
                <TableCell
                  key={`t-${periodLabel(month.year, month.month)}`}
                  align="center"
                  sx={{ color: 'primary.main' }}
                >
                  {target.toFixed(1)}
                </TableCell>
              ))}
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Fact</TableCell>
              {months.map((month) => (
                <TableCell key={`a-${periodLabel(month.year, month.month)}`} align="center">
                  {formatPct(month.actual)}
                </TableCell>
              ))}
            </TableRow>
            <TableRow data-testid="chain-plan-cum-plan">
              <TableCell sx={{ fontWeight: 600 }}>Cum plan</TableCell>
              {cumPlan.map((value, index) => (
                <TableCell
                  key={`cp-${periodLabel(months[index].year, months[index].month)}`}
                  align="center"
                >
                  {formatPct(value)}
                </TableCell>
              ))}
            </TableRow>
            <TableRow data-testid="chain-plan-cum-fact">
              <TableCell sx={{ fontWeight: 600 }}>Cum fact</TableCell>
              {cumFact.map((value, index) => (
                <TableCell
                  key={`cf-${periodLabel(months[index].year, months[index].month)}`}
                  align="center"
                >
                  {formatPct(value)}
                </TableCell>
              ))}
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Δ fact − plan</TableCell>
              {months.map((month) => {
                const selected =
                  selectedYear === month.year && selectedMonth === month.month;
                const label = formatDelta(month.delta);
                const color =
                  month.delta == null
                    ? undefined
                    : month.delta >= 0
                      ? 'success.main'
                      : 'error.main';
                return (
                  <TableCell
                    key={`d-${periodLabel(month.year, month.month)}`}
                    align="center"
                    sx={{
                      color,
                      bgcolor: selected ? 'action.selected' : undefined,
                      p: onSelectMonth && month.delta != null ? 0 : undefined,
                    }}
                  >
                    {onSelectMonth && month.delta != null ? (
                      <ButtonBase
                        onClick={() => onSelectMonth(month.year, month.month)}
                        data-testid={`chain-plan-delta-${periodLabel(month.year, month.month)}`}
                        title="Show store drivers for this month"
                        sx={{
                          width: '100%',
                          py: 0.75,
                          px: 0.5,
                          fontSize: 'inherit',
                          fontWeight: 700,
                          color: 'inherit',
                          textDecoration: 'underline',
                          textUnderlineOffset: 2,
                          borderRadius: 0.5,
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                      >
                        {label}
                      </ButtonBase>
                    ) : (
                      label
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          </TableBody>
        </Table>
      </Box>
      <Typography variant="caption" color="text.secondary" component="div" sx={{ flexShrink: 0 }}>
        Ref {referenceLabel} · EOY plan {formatPct(last.estimate)}% vs target {target.toFixed(1)}% (
        {gapToTarget >= -1e-9
          ? `on path ${gapToTarget >= 0 ? '+' : ''}${gapToTarget.toFixed(1)} pp`
          : `short ${gapToTarget.toFixed(1)} pp`}
        ) · facts {monthsWithActual}/{months.length}
        {onSelectMonth ? ' · click underlined Δ for store drivers' : ''}
      </Typography>
    </Stack>
  );
}
