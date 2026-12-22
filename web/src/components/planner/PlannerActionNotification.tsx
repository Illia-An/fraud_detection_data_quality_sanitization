import { Alert, Snackbar } from '@mui/material';

interface PlannerActionNotificationProps {
  note: string | null;
  onDismiss: () => void;
}

export function PlannerActionNotification({ note, onDismiss }: PlannerActionNotificationProps) {
  return (
    <Snackbar
      open={note != null}
      autoHideDuration={12000}
      onClose={(_, reason) => {
        if (reason === 'clickaway') {
          return;
        }
        onDismiss();
      }}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      data-testid="planner-action-snackbar"
    >
      <Alert
        severity="info"
        variant="filled"
        onClose={onDismiss}
        sx={{ width: '100%', maxWidth: 560, alignItems: 'center' }}
        data-testid="planner-action-note"
      >
        {note}
      </Alert>
    </Snackbar>
  );
}
