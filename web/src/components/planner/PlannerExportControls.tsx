import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  CircularProgress,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';

import { useT } from '../../i18n';
import {
  FIGMA_CONTROLS_FIELD_GAP_PX,
  FIGMA_SECONDARY_BUTTON_HEIGHT_PX,
} from './figmaPlannerLayout';

interface PlannerExportControlsProps {
  canExportCsv: boolean;
  canExportExcel: boolean;
  excelExporting: boolean;
  onExportCsv: () => void;
  onExportExcel: () => void;
}

export function PlannerExportControls({
  canExportCsv,
  canExportExcel,
  excelExporting,
  onExportCsv,
  onExportExcel,
}: PlannerExportControlsProps) {
  const t = useT();

  return (
    <Accordion
      disableGutters
      elevation={0}
      defaultExpanded={false}
      sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}
      data-testid="planner-export-disclosure"
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ minHeight: 32 }}>
        <Typography variant="caption" fontWeight={600}>
          {t('planner.exportDisclosure')}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>
        <Stack direction="row" spacing={`${FIGMA_CONTROLS_FIELD_GAP_PX}px`}>
          <Tooltip title={canExportCsv ? '' : t('planner.exportDisabledTip')}>
            <span style={{ flex: 1 }}>
              <Button
                variant="outlined"
                fullWidth
                size="small"
                sx={{ height: FIGMA_SECONDARY_BUTTON_HEIGHT_PX }}
                startIcon={<DownloadRoundedIcon />}
                disabled={!canExportCsv}
                onClick={onExportCsv}
              >
                {t('planner.exportCsv')}
              </Button>
            </span>
          </Tooltip>
          <Tooltip title={canExportExcel ? '' : t('planner.exportExcelDisabledTip')}>
            <span style={{ flex: 1 }}>
              <Button
                variant="outlined"
                fullWidth
                size="small"
                sx={{ height: FIGMA_SECONDARY_BUTTON_HEIGHT_PX }}
                startIcon={
                  excelExporting ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    <DownloadRoundedIcon />
                  )
                }
                disabled={!canExportExcel || excelExporting}
                onClick={onExportExcel}
                data-testid="planner-export-excel"
              >
                {t('planner.exportExcel')}
              </Button>
            </span>
          </Tooltip>
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}
