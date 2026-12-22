import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { Button, CircularProgress, Stack, Tooltip } from '@mui/material';

import { useT } from '../../i18n';
import {
  FIGMA_CONTROLS_FIELD_GAP_PX,
  FIGMA_SECONDARY_BUTTON_HEIGHT_PX,
} from './figmaPlannerLayout';

interface PlannerPlanActionsProps {
  canSave: boolean;
  isSaving: boolean;
  canRevert: boolean;
  onSave: () => void;
  onRevert: () => void;
}

export function PlannerPlanActions({
  canSave,
  isSaving,
  canRevert,
  onSave,
  onRevert,
}: PlannerPlanActionsProps) {
  const t = useT();

  return (
    <Stack direction="row" spacing={`${FIGMA_CONTROLS_FIELD_GAP_PX}px`}>
      <Tooltip title={canSave ? t('planner.savePlanTip') : t('planner.savePlanDisabledTip')}>
        <span style={{ flex: 1 }}>
          <Button
            variant="outlined"
            color="secondary"
            fullWidth
            size="small"
            sx={{ height: FIGMA_SECONDARY_BUTTON_HEIGHT_PX }}
            startIcon={
              isSaving ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <SaveRoundedIcon />
              )
            }
            disabled={!canSave || isSaving}
            onClick={onSave}
            data-testid="planner-save-plan"
          >
            {t('planner.savePlan')}
          </Button>
        </span>
      </Tooltip>
      <Tooltip title={canRevert ? t('planner.revertDraftTip') : t('planner.revertDraftDisabledTip')}>
        <span style={{ flex: 1 }}>
          <Button
            variant="outlined"
            color="warning"
            fullWidth
            size="small"
            sx={{ height: FIGMA_SECONDARY_BUTTON_HEIGHT_PX }}
            disabled={!canRevert}
            onClick={onRevert}
            data-testid="planner-revert-draft"
          >
            {t('planner.revertDraft')}
          </Button>
        </span>
      </Tooltip>
    </Stack>
  );
}
