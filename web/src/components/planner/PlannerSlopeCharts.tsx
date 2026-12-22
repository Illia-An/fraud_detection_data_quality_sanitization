import { Box, Card, CardContent, Stack, Typography } from '@mui/material';

import { useT } from '../../i18n';
import type { CumulativeSlopePlotLayers } from './cumulativeSlopeLayers';
import { SlopeCumulativePanel } from './SlopeCumulativePanel';
import { NETWORK_SLOPE_CHART_GAP_PX } from './slopeHeroShared';
import { SlopeMonthlyPanel } from './SlopeMonthlyPanel';

interface PlannerSlopeChartsProps {
  layers: CumulativeSlopePlotLayers | null;
  hasPanel: boolean;
}

export function PlannerSlopeCharts({ layers, hasPanel }: PlannerSlopeChartsProps) {
  const t = useT();

  return (
    <Box
      data-testid="planner-slope-chart-stack"
      sx={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: `${NETWORK_SLOPE_CHART_GAP_PX}px`,
        width: '100%',
      }}
    >
      <Card
        variant="outlined"
        data-testid="planner-slope-cumulative"
        data-density="viewport"
        sx={{
          flex: 1,
          minHeight: 0,
          width: '100%',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          borderWidth: 2,
          borderColor: 'primary.light',
          overflow: 'hidden',
        }}
      >
        <CardContent
          sx={{
            flex: 1,
            minHeight: 0,
            pt: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            '&:last-child': { pb: 1.5 },
          }}
        >
          {layers ? (
            <SlopeCumulativePanel layers={layers} />
          ) : (
            <Stack
              spacing={0.5}
              sx={{ flex: 1, px: 0.5 }}
              data-testid="slope-cumulative-placeholder"
            >
              <Typography variant="caption" color="text.secondary">
                {t('planner.slope.panelCumulative')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ m: 'auto' }}>
                {hasPanel ? t('planner.heroNeedSimulation') : t('planner.heroNeedPanel')}
              </Typography>
            </Stack>
          )}
        </CardContent>
      </Card>

      <Card
        variant="outlined"
        data-testid="planner-slope-monthly"
        data-density="viewport"
        sx={{
          flex: 1,
          minHeight: 0,
          width: '100%',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <CardContent
          sx={{
            flex: 1,
            minHeight: 0,
            pt: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            '&:last-child': { pb: 1.5 },
          }}
        >
          {layers ? (
            <SlopeMonthlyPanel layers={layers} />
          ) : (
            <Stack
              spacing={0.5}
              sx={{ flex: 1, px: 0.5 }}
              data-testid="slope-monthly-placeholder"
            >
              <Typography variant="caption" color="text.secondary">
                {t('planner.slope.panelMonthly')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ m: 'auto' }}>
                {hasPanel ? t('planner.heroNeedSimulation') : t('planner.heroNeedPanel')}
              </Typography>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
