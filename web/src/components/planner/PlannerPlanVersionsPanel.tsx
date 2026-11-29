/** Plan versions list + compare disclosure (SPEC-M004). */

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Stack,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useMemo, useState } from 'react';

import { usePlanVersion, usePlanVersions } from '../../api/hooks';
import { useT } from '../../i18n';
import {
  comparePlanVersions,
  versionRole,
  versionsForPlanningYear,
} from './planVersionsCompare';

export interface PlannerPlanVersionsPanelProps {
  planningYear: number;
  activePlanVersionId: string | null;
  onSetActive: (id: string) => void;
}

function shortId(id: string): string {
  return id.length > 8 ? `${id.slice(0, 8)}…` : id;
}

function fmtYm(asOf: { year: number; month: number }): string {
  return `${asOf.year}-${String(asOf.month).padStart(2, '0')}`;
}

function fmtPp(n: number): string {
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(2)}`;
}

export function PlannerPlanVersionsPanel({
  planningYear,
  activePlanVersionId,
  onSetActive,
}: PlannerPlanVersionsPanelProps) {
  const t = useT();
  const listQuery = usePlanVersions();
  const yearItems = useMemo(
    () => versionsForPlanningYear(listQuery.data?.items ?? [], planningYear),
    [listQuery.data?.items, planningYear],
  );
  const [compareSelectedId, setCompareSelectedId] = useState<string | null>(null);

  const baselineId = yearItems[0]?.id ?? null;
  const effectiveCompareId =
    compareSelectedId != null && yearItems.some((v) => v.id === compareSelectedId)
      ? compareSelectedId
      : yearItems.length >= 2
        ? yearItems[yearItems.length - 1].id
        : null;

  const baselineQuery = usePlanVersion(baselineId, baselineId != null && effectiveCompareId != null);
  const selectedQuery = usePlanVersion(
    effectiveCompareId,
    baselineId != null && effectiveCompareId != null && effectiveCompareId !== baselineId,
  );

  const compareSummary = useMemo(() => {
    if (
      baselineQuery.data == null ||
      selectedQuery.data == null ||
      baselineId == null ||
      effectiveCompareId == null ||
      baselineId === effectiveCompareId
    ) {
      return null;
    }
    return comparePlanVersions(baselineQuery.data, selectedQuery.data);
  }, [baselineQuery.data, selectedQuery.data, baselineId, effectiveCompareId]);

  return (
    <Accordion
      disableGutters
      elevation={0}
      defaultExpanded={false}
      sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}
      data-testid="planner-versions-disclosure"
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ minHeight: 32 }}>
        <Typography variant="caption" fontWeight={600}>
          {t('planner.versions.disclosure')}
          {yearItems.length > 0 ? ` (${yearItems.length})` : ''}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>
        <Stack
          spacing={1}
          data-testid="planner-versions-scroll"
          sx={{
            maxHeight: { xs: 360, md: 480 },
            overflowY: 'auto',
            pr: 0.5,
          }}
        >
          {listQuery.isLoading ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <CircularProgress size={14} />
              <Typography variant="caption" color="text.secondary">
                {t('planner.versions.loading')}
              </Typography>
            </Stack>
          ) : null}
          {listQuery.isError ? (
            <Alert severity="error" sx={{ py: 0.5 }} data-testid="planner-versions-error">
              {t('planner.versions.loadFailed')}
            </Alert>
          ) : null}
          {!listQuery.isLoading && !listQuery.isError && yearItems.length === 0 ? (
            <Typography
              variant="caption"
              color="text.secondary"
              data-testid="planner-versions-empty"
            >
              {t('planner.versions.empty')}
            </Typography>
          ) : null}
          {yearItems.map((item) => {
            const role = versionRole(item, yearItems, activePlanVersionId);
            const isActive = item.id === activePlanVersionId;
            return (
              <Box
                key={item.id}
                data-testid={`planner-version-row-${item.id}`}
                sx={{
                  border: 1,
                  borderColor: isActive ? 'primary.main' : 'divider',
                  borderRadius: 1,
                  px: 1,
                  py: 0.75,
                }}
              >
                <Stack spacing={0.5}>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap alignItems="center">
                    <Typography variant="caption" fontWeight={600} sx={{ fontFamily: 'monospace' }}>
                      {shortId(item.id)}
                    </Typography>
                    {role === 'original' ? (
                      <Chip size="small" label={t('planner.versions.original')} color="default" />
                    ) : null}
                    {role === 'updated' ? (
                      <Chip size="small" label={t('planner.versions.updated')} color="primary" />
                    ) : null}
                    {isActive ? (
                      <Chip size="small" label={t('planner.versions.active')} color="success" variant="outlined" />
                    ) : null}
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    {t('planner.versions.rowMeta', {
                      target: item.network_target.toFixed(1),
                      asOf: fmtYm(item.as_of),
                      stores: item.store_count,
                      mean: item.network_mean_at_save.toFixed(1),
                    })}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.created_at}
                    {item.label ? ` · ${item.label}` : ''}
                  </Typography>
                  <Stack direction="row" spacing={0.75}>
                    <Button
                      size="small"
                      variant={isActive ? 'contained' : 'outlined'}
                      disabled={isActive}
                      onClick={() => onSetActive(item.id)}
                      data-testid={`planner-version-set-active-${item.id}`}
                    >
                      {t('planner.versions.setActive')}
                    </Button>
                    {yearItems.length >= 2 && item.id !== baselineId ? (
                      <Button
                        size="small"
                        variant={effectiveCompareId === item.id ? 'contained' : 'text'}
                        onClick={() => setCompareSelectedId(item.id)}
                        data-testid={`planner-version-compare-${item.id}`}
                      >
                        {t('planner.versions.compare')}
                      </Button>
                    ) : null}
                  </Stack>
                </Stack>
              </Box>
            );
          })}

          {yearItems.length >= 2 && baselineId != null && effectiveCompareId != null ? (
            <Box
              data-testid="planner-versions-compare"
              sx={{ border: 1, borderColor: 'divider', borderRadius: 1, px: 1, py: 0.75 }}
            >
              <Typography variant="caption" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                {t('planner.versions.compareTitle')}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.75 }}>
                {t('planner.versions.comparePair', {
                  baseline: shortId(baselineId),
                  selected: shortId(effectiveCompareId),
                })}
              </Typography>
              {(baselineQuery.isFetching || selectedQuery.isFetching) && compareSummary == null ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <CircularProgress size={14} />
                  <Typography variant="caption">{t('planner.versions.compareLoading')}</Typography>
                </Stack>
              ) : null}
              {baselineQuery.isError || selectedQuery.isError ? (
                <Alert severity="error" sx={{ py: 0.5 }}>
                  {t('planner.versions.compareFailed')}
                </Alert>
              ) : null}
              {compareSummary != null ? (
                <Stack spacing={0.35} data-testid="planner-versions-compare-summary">
                  <Typography variant="caption">
                    {t('planner.versions.diffNetworkTarget', {
                      delta: fmtPp(compareSummary.networkTargetDelta),
                    })}
                  </Typography>
                  <Typography variant="caption">
                    {t('planner.versions.diffNetworkMean', {
                      delta: fmtPp(compareSummary.networkMeanDelta),
                    })}
                  </Typography>
                  <Typography variant="caption">
                    {t('planner.versions.diffAsOf', {
                      changed: compareSummary.asOfChanged
                        ? t('planner.versions.yes')
                        : t('planner.versions.no'),
                    })}
                  </Typography>
                  <Typography variant="caption">
                    {t('planner.versions.diffStores', {
                      baseline: compareSummary.storeCountBaseline,
                      selected: compareSummary.storeCountSelected,
                      changed: compareSummary.storesWithImpliedDelta,
                      maxImplied: compareSummary.maxAbsImpliedDelta.toFixed(2),
                    })}
                  </Typography>
                  <Typography variant="caption">
                    {t('planner.versions.diffMonthCells', {
                      cells: compareSummary.monthCellDeltas,
                      max: compareSummary.maxAbsMonthDelta.toFixed(2),
                    })}
                  </Typography>
                </Stack>
              ) : null}
            </Box>
          ) : null}
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
