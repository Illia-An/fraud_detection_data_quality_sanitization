/** Rule-based EOY recommendations panel (SPEC-M008) — replaces chat stub as advice surface. */

import { Box, Button, Stack, Typography } from '@mui/material';
import { useMemo } from 'react';

import { useT } from '../../i18n';
import type { UnreachableHint } from '../../schemas/cumulativePlan';
import type { PlanMonitoringInsights } from '../../schemas/planMonitoring';
import {
  buildEoyRecommendations,
  type EoyRecommendation,
} from './eoyRecommendations';

export interface AtRiskRecommendationsPanelProps {
  insights: PlanMonitoringInsights;
  unreachable?: readonly UnreachableHint[];
  onInspect: (storeId: number) => void;
  onApplyLiftBehind?: () => void;
  onApplyUnreachable?: (storeId: number) => void;
  liftBehindDisabled?: boolean;
  unreachablePending?: boolean;
  /** Live Slope EOY forecast for status-quo card. */
  eoyForecast?: number | null;
  networkTarget?: number | null;
}

export function AtRiskRecommendationsPanel({
  insights,
  unreachable = [],
  onInspect,
  onApplyLiftBehind,
  onApplyUnreachable,
  liftBehindDisabled = false,
  unreachablePending = false,
  eoyForecast = null,
  networkTarget = null,
}: AtRiskRecommendationsPanelProps) {
  const t = useT();
  const recommendations = useMemo(
    () => buildEoyRecommendations(insights, unreachable, { eoyForecast, networkTarget }),
    [insights, unreachable, eoyForecast, networkTarget],
  );

  const applyLabel = (rec: EoyRecommendation): string => {
    if (rec.applyAction === 'inspect') {
      return t('planner.atRisk.inspect');
    }
    if (rec.applyAction === 'none') {
      return t('planner.reco.applyNone');
    }
    return t('planner.reco.apply');
  };

  const handleApply = (rec: EoyRecommendation) => {
    if (rec.applyAction === 'inspect' && rec.storeId != null) {
      onInspect(rec.storeId);
      return;
    }
    if (rec.applyAction === 'lift_behind') {
      onApplyLiftBehind?.();
      return;
    }
    if (rec.applyAction === 'unreachable' && rec.storeId != null) {
      onApplyUnreachable?.(rec.storeId);
    }
  };

  return (
    <Box
      data-testid="atrisk-recommendations-panel"
      sx={{
        flex: '1 1 50%',
        minWidth: 0,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        overflow: 'hidden',
        bgcolor: 'background.paper',
      }}
    >
      <Typography
        variant="caption"
        fontWeight={700}
        color="text.secondary"
        sx={{ px: 1.25, py: 0.5, flexShrink: 0, borderBottom: 1, borderColor: 'divider' }}
      >
        {t('planner.reco.panelTitle')}
      </Typography>
      <Stack spacing={1} sx={{ flex: 1, minHeight: 0, overflow: 'auto', p: 1 }}>
        {recommendations.length === 0 ? (
          <Typography variant="caption" color="text.secondary" data-testid="atrisk-recommendations-empty">
            {t('planner.reco.empty')}
          </Typography>
        ) : (
          recommendations.map((rec) => (
            <Box
              key={rec.id}
              data-testid={`atrisk-reco-${rec.id}`}
              sx={{ border: 1, borderColor: 'divider', borderRadius: 1, px: 1, py: 0.75 }}
            >
              <Typography variant="caption" fontWeight={700} display="block">
                {t(rec.titleKey, rec.params)}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.25 }}>
                {t(rec.bodyKey, rec.params)}
              </Typography>
              <Typography
                variant="caption"
                color="warning.main"
                display="block"
                sx={{ mt: 0.5 }}
                data-testid={`atrisk-reco-consequence-${rec.id}`}
              >
                {t(rec.consequenceKey)}
              </Typography>
              {rec.applyAction !== 'none' ? (
                <Button
                  size="small"
                  variant="outlined"
                  sx={{ mt: 0.75 }}
                  disabled={
                    (rec.applyAction === 'lift_behind' &&
                      (liftBehindDisabled || onApplyLiftBehind == null)) ||
                    (rec.applyAction === 'unreachable' &&
                      (unreachablePending || onApplyUnreachable == null))
                  }
                  onClick={() => handleApply(rec)}
                  data-testid={`atrisk-reco-apply-${rec.id}`}
                >
                  {rec.applyAction === 'unreachable' && unreachablePending
                    ? t('planner.unreachable.applyPending')
                    : applyLabel(rec)}
                </Button>
              ) : null}
            </Box>
          ))
        )}
      </Stack>
    </Box>
  );
}
