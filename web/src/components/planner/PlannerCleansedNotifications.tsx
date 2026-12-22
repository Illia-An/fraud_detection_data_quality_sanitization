import { Alert } from '@mui/material';

import { useT } from '../../i18n';

interface PlannerCleansedNotificationsProps {
  panelRefreshNote: boolean;
  resimNote: 'ok' | 'failed' | 'need_run' | null;
  onDismissRefresh: () => void;
  onDismissResim: () => void;
}

export function PlannerCleansedNotifications({
  panelRefreshNote,
  resimNote,
  onDismissRefresh,
  onDismissResim,
}: PlannerCleansedNotificationsProps) {
  const t = useT();

  return (
    <>
      {panelRefreshNote ? (
        <Alert
          severity="info"
          sx={{ py: 0.5 }}
          onClose={onDismissRefresh}
          data-testid="planner-cleansed-refreshed"
        >
          {t('planner.cleansed.refreshed')}
        </Alert>
      ) : null}
      {resimNote === 'ok' ? (
        <Alert
          severity="success"
          sx={{ py: 0.5 }}
          onClose={onDismissResim}
          data-testid="planner-resim-ok"
        >
          {t('planner.cleansed.resimOk')}
        </Alert>
      ) : null}
      {resimNote === 'failed' ? (
        <Alert
          severity="error"
          sx={{ py: 0.5 }}
          onClose={onDismissResim}
          data-testid="planner-resim-failed"
        >
          {t('planner.cleansed.resimFailed')}
        </Alert>
      ) : null}
      {resimNote === 'need_run' ? (
        <Alert
          severity="info"
          sx={{ py: 0.5 }}
          onClose={onDismissResim}
          data-testid="planner-resim-need-run"
        >
          {t('planner.cleansed.resimNeedRun')}
        </Alert>
      ) : null}
    </>
  );
}
