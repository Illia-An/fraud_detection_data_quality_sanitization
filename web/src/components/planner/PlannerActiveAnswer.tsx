import UndoRoundedIcon from '@mui/icons-material/UndoRounded';
import { Button, Chip, Stack, Tooltip } from '@mui/material';

import { useT } from '../../i18n';
import { activeAnswerLabelKey, type ActiveAnswer } from './activeAnswer';

interface PlannerActiveAnswerProps {
  activeAnswer: ActiveAnswer | null;
  hasUndo: boolean;
  onUndo: () => void;
}

export function PlannerActiveAnswer({
  activeAnswer,
  hasUndo,
  onUndo,
}: PlannerActiveAnswerProps) {
  const t = useT();

  return (
    <Stack
      direction="row"
      spacing={0.5}
      alignItems="center"
      sx={{ alignSelf: 'center', flexShrink: 0 }}
    >
      {activeAnswer ? (
        <Chip
          color="primary"
          variant="outlined"
          size="small"
          data-testid="planner-active-answer"
          label={t('planner.answer.chip', {
            label: t(activeAnswerLabelKey(activeAnswer)),
          })}
          sx={{
            fontWeight: 600,
            maxWidth: { xs: '100%', md: 240 },
            '& .MuiChip-label': { overflow: 'hidden', textOverflow: 'ellipsis' },
          }}
        />
      ) : null}
      {hasUndo ? (
        <Tooltip title={t('planner.answer.undoTip')}>
          <Button
            size="small"
            variant="text"
            startIcon={<UndoRoundedIcon fontSize="small" />}
            onClick={onUndo}
            data-testid="planner-undo-answer"
            sx={{ flexShrink: 0, minWidth: 0, px: 1, height: 28 }}
          >
            {t('planner.answer.undo')}
          </Button>
        </Tooltip>
      ) : null}
    </Stack>
  );
}
