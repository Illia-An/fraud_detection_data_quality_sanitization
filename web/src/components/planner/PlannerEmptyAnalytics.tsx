import { Alert, Box, Card, CardContent, Stack, Typography } from '@mui/material';

import { useT } from '../../i18n';
import {
  NETWORK_SLOPE_CARD_HEIGHT_OVERVIEW_PX,
  NETWORK_SLOPE_CHART_GAP_PX,
  PLANNER_ANALYTICS_PADDING_PX,
  PLANNER_ANALYTICS_SECTION_GAP_PX,
} from './slopeHeroShared';

interface PlannerEmptyAnalyticsProps {
  baselineReady: boolean;
  hasPanel: boolean;
}

export function PlannerEmptyAnalytics({ baselineReady, hasPanel }: PlannerEmptyAnalyticsProps) {
  const t = useT();

  return (
    <Box
      data-testid="planner-analytics-empty"
      sx={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: `${PLANNER_ANALYTICS_SECTION_GAP_PX}px`,
        px: { md: `${PLANNER_ANALYTICS_PADDING_PX}px` },
        pt: { md: `${PLANNER_ANALYTICS_PADDING_PX}px` },
        overflow: 'auto',
        pb: `${PLANNER_ANALYTICS_PADDING_PX}px`,
      }}
    >
      <Alert severity="info" sx={{ flexShrink: 0 }}>
        {baselineReady ? t('planner.emptyReady') : t('planner.emptyWaiting')}
      </Alert>
      <Box
        data-testid="planner-slope-chart-stack"
        sx={{
          flex: '0 0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: `${NETWORK_SLOPE_CHART_GAP_PX}px`,
          width: '100%',
        }}
      >
        <Card
          variant="outlined"
          data-testid="planner-slope-cumulative"
          sx={{
            flex: '0 0 auto',
            height: NETWORK_SLOPE_CARD_HEIGHT_OVERVIEW_PX,
            borderWidth: 2,
            borderColor: 'primary.light',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Stack spacing={0.5} sx={{ flex: 1 }} data-testid="slope-cumulative-placeholder">
              <Typography variant="caption" color="text.secondary">
                {t('planner.slope.panelCumulative')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ m: 'auto' }}>
                {hasPanel ? t('planner.heroNeedSimulation') : t('planner.heroNeedPanel')}
              </Typography>
            </Stack>
          </CardContent>
        </Card>
        <Card
          variant="outlined"
          data-testid="planner-slope-monthly"
          sx={{
            flex: '0 0 auto',
            height: NETWORK_SLOPE_CARD_HEIGHT_OVERVIEW_PX,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Stack spacing={0.5} sx={{ flex: 1 }} data-testid="slope-monthly-placeholder">
              <Typography variant="caption" color="text.secondary">
                {t('planner.slope.panelMonthly')}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ m: 'auto' }}>
                {hasPanel ? t('planner.heroNeedSimulation') : t('planner.heroNeedPanel')}
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
