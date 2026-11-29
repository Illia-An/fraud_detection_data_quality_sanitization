import { Box, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

import { formatSlopeMonthHeaders } from './planner/slopeAxisFormat';
import type { DirectedMonthScore } from '../schemas/metricScore';
import {
  collectHeatmapScores,
  heatmapCellColor,
  periodLabel,
} from '../schemas/plan';

export interface ProjectionHeatmapPlan {
  chain_trajectory: DirectedMonthScore[];
  projections: { store_id: number; months: DirectedMonthScore[] }[];
}

interface ProjectionHeatmapProps {
  plan: ProjectionHeatmapPlan;
}

function scoreForPeriod(
  months: DirectedMonthScore[],
  year: number,
  month: number,
): number | null {
  const hit = months.find((m) => m.year === year && m.month === month);
  return hit?.score ?? null;
}

/**
 * Store × month plan scores. Parent supplies filtered `plan` (e.g. store id text filter).
 * Table fills remaining height and scrolls on its own.
 */
export function ProjectionHeatmap({ plan }: ProjectionHeatmapProps) {
  const periods = plan.chain_trajectory;
  const headers = formatSlopeMonthHeaders(periods);
  const scores = collectHeatmapScores(plan);
  const min = scores.length ? Math.min(...scores) : 0;
  const max = scores.length ? Math.max(...scores) : 100;

  return (
    <Stack
      spacing={0.75}
      data-testid="projection-heatmap"
      sx={{
        flex: 1,
        minHeight: { xs: 240, md: '40cqh' },
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Absolute fill so overflow:auto always has a bounded box (Accordion Collapse
          otherwise grows with table content and never scrolls). */}
      <Box
        sx={{
          position: 'relative',
          flex: 1,
          minHeight: 0,
          border: 1,
          borderColor: 'divider',
          borderRadius: 1,
        }}
      >
        <Box
          data-testid="projection-heatmap-scroll"
          sx={{
            position: 'absolute',
            inset: 0,
            overflow: 'auto',
            scrollbarGutter: 'stable',
          }}
        >
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Store</TableCell>
                {periods.map((period, index) => (
                  <TableCell key={periodLabel(period.year, period.month)} align="center">
                    {headers[index]}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Chain</TableCell>
                {periods.map((period) => {
                  const score = scoreForPeriod(plan.chain_trajectory, period.year, period.month);
                  return (
                    <TableCell
                      key={`chain-${periodLabel(period.year, period.month)}`}
                      align="center"
                      sx={{ bgcolor: heatmapCellColor(score, min, max), fontWeight: 600 }}
                    >
                      {score == null ? '—' : score.toFixed(1)}
                    </TableCell>
                  );
                })}
              </TableRow>
              {plan.projections.map((projection) => (
                <TableRow key={projection.store_id}>
                  <TableCell sx={{ fontWeight: 600 }}>{projection.store_id}</TableCell>
                  {periods.map((period) => {
                    const score = scoreForPeriod(projection.months, period.year, period.month);
                    return (
                      <TableCell
                        key={`${projection.store_id}-${periodLabel(period.year, period.month)}`}
                        align="center"
                        sx={{ bgcolor: heatmapCellColor(score, min, max) }}
                      >
                        {score == null ? '—' : score.toFixed(1)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
        Higher = greener. Use the store filter above to narrow rows (empty = all).
      </Typography>
    </Stack>
  );
}
