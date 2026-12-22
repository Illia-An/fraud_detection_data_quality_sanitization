import { Button, Chip, Tooltip } from '@mui/material';

import { useT } from '../../i18n';

interface PlannerStoreInspectActionsProps {
  unreachableCount: number;
  inspectDisabled: boolean;
  onUnreachableClick: () => void;
  onInspectClick: () => void;
}

export function PlannerStoreInspectActions({
  unreachableCount,
  inspectDisabled,
  onUnreachableClick,
  onInspectClick,
}: PlannerStoreInspectActionsProps) {
  const t = useT();

  return (
    <>
      {unreachableCount > 0 ? (
        <Tooltip title={t('planner.unreachableChipTip')}>
          <Chip
            size="small"
            color="warning"
            clickable
            onClick={onUnreachableClick}
            sx={{ flexShrink: 0 }}
            label={t('planner.unreachableChip', { count: unreachableCount })}
            data-testid="planner-unreachable-chip"
          />
        </Tooltip>
      ) : null}
      <Button
        size="small"
        variant="outlined"
        data-testid="planner-inspect-store"
        disabled={inspectDisabled}
        onClick={onInspectClick}
        sx={{
          ml: 'auto',
          flexShrink: 0,
          height: 28,
          textTransform: 'none',
          fontWeight: 600,
        }}
      >
        {t('planner.inspect.openStore')}
      </Button>
    </>
  );
}
