/** Cleansed panel status + Refresh / Re-simulate (SPEC-M001 / M003). */

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import RefreshIcon from '@mui/icons-material/Refresh';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { useT } from '../../i18n';
import type { CleansedPanelSliceSummary } from './cleansedPanelSlice';

export interface PlannerCleansedSliceBarProps {
  summary: CleansedPanelSliceSummary | null;
  /** True when in-session processResult fingerprint differs from last adopted slice. */
  stale: boolean;
  /** ISO timestamp when the current slice was last adopted / refreshed. */
  adoptedAt?: string | null;
  onRefresh: () => void;
  /** Re-run Slope simulation with current facts + active plan version. */
  onResimulate?: () => void;
  canResimulate?: boolean;
  resimulatePending?: boolean;
}

function formatAdoptedAt(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    return iso;
  }
  return d.toLocaleString();
}

export function PlannerCleansedSliceBar({
  summary,
  stale,
  adoptedAt = null,
  onRefresh,
  onResimulate,
  canResimulate = false,
  resimulatePending = false,
}: PlannerCleansedSliceBarProps) {
  const t = useT();

  if (summary == null) {
    return (
      <Alert
        severity="warning"
        sx={{ py: 0.5 }}
        data-testid="planner-cleansed-slice-missing"
        action={
          <Button
            color="inherit"
            size="small"
            component={RouterLink}
            to="/"
            data-testid="planner-cleansed-open-sanitization"
          >
            {t('planner.cleansed.openSanitization')}
          </Button>
        }
      >
        {t('planner.cleansed.missing')}
      </Alert>
    );
  }

  return (
    <Box
      data-testid="planner-cleansed-slice-bar"
      sx={{
        border: 1,
        borderColor: stale ? 'warning.main' : 'divider',
        borderRadius: 1,
        px: 1,
        py: 0.75,
      }}
    >
      <Stack spacing={0.75}>
        <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 0.8, lineHeight: 1.2 }}>
          {t('planner.cleansed.section')}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          data-testid="planner-cleansed-slice-summary"
          sx={{ lineHeight: 1.35 }}
        >
          {t('planner.cleansed.summary', {
            stores: String(summary.storeCount),
            rows: String(summary.rowCount),
            lastFact: summary.lastFactLabel ?? '—',
            period:
              summary.periodStart != null && summary.periodEnd != null
                ? `${summary.periodStart} → ${summary.periodEnd}`
                : (summary.lastFactLabel ?? '—'),
          })}
        </Typography>
        {adoptedAt != null ? (
          <Typography
            variant="caption"
            color="text.secondary"
            data-testid="planner-cleansed-adopted-at"
            sx={{ lineHeight: 1.35 }}
          >
            {t('planner.cleansed.adoptedAt', { when: formatAdoptedAt(adoptedAt) })}
          </Typography>
        ) : null}
        {stale ? (
          <Alert severity="warning" sx={{ py: 0.25 }} data-testid="planner-cleansed-slice-stale">
            {t('planner.cleansed.stale')}
          </Alert>
        ) : null}
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          <Button
            size="small"
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={onRefresh}
            disabled={resimulatePending}
            data-testid="planner-cleansed-refresh"
            sx={{ flex: '1 1 auto' }}
          >
            {t('planner.cleansed.refresh')}
          </Button>
          {onResimulate != null ? (
            <Button
              size="small"
              variant="contained"
              color="secondary"
              startIcon={
                resimulatePending ? (
                  <CircularProgress size={14} color="inherit" />
                ) : (
                  <PlayArrowIcon />
                )
              }
              onClick={onResimulate}
              disabled={!canResimulate || resimulatePending}
              data-testid="planner-resimulate"
              sx={{ flex: '1 1 auto' }}
            >
              {resimulatePending
                ? t('planner.cleansed.resimulating')
                : t('planner.cleansed.resimulate')}
            </Button>
          ) : null}
          <Button
            size="small"
            variant="text"
            component={RouterLink}
            to="/"
            data-testid="planner-cleansed-open-sanitization"
          >
            {t('planner.cleansed.openSanitization')}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
