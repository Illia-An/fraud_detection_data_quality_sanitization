import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import type { ReactNode } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

import {
  FIGMA_NAV_GROUP_GAP_PX,
  FIGMA_NAV_ITEM_GAP_PX,
  FIGMA_NAV_ITEM_HEIGHT_PX,
  FIGMA_NAV_PADDING_PX,
} from '../../components/planner/figmaPlannerLayout';
import { useT, type MessageKey } from '../../i18n';

const mainListItems: {
  textKey: MessageKey;
  icon: ReactNode;
  path: string;
}[] = [
  { textKey: 'nav.sanitization', icon: <ScienceRoundedIcon />, path: '/' },
  { textKey: 'nav.planner', icon: <CalendarMonthRoundedIcon />, path: '/planner' },
  { textKey: 'nav.ttsPlanner', icon: <SpeedRoundedIcon />, path: '/planner-tts' },
];

function isSelectedPath(currentPath: string, itemPath: string): boolean {
  if (itemPath === '/') {
    return currentPath === '/';
  }
  return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
}

interface MenuContentProps {
  collapsed?: boolean;
}

export default function MenuContent({ collapsed = false }: MenuContentProps) {
  const location = useLocation();
  const t = useT();

  return (
    <Stack
      sx={{
        flexGrow: 1,
        p: `${FIGMA_NAV_PADDING_PX}px`,
        justifyContent: 'space-between',
        gap: `${FIGMA_NAV_GROUP_GAP_PX}px`,
      }}
    >
      <List
        dense
        sx={{ display: 'flex', flexDirection: 'column', gap: `${FIGMA_NAV_ITEM_GAP_PX}px` }}
      >
        {mainListItems.map((item) => {
          const label = t(item.textKey);
          const button = (
            <ListItemButton
              component={RouterLink}
              to={item.path}
              selected={isSelectedPath(location.pathname, item.path)}
              // Collapsed rail hides ListItemText — keep an accessible name for a11y/e2e.
              aria-label={label}
              sx={{
                justifyContent: collapsed ? 'center' : 'flex-start',
                px: collapsed ? 1 : 2,
                minHeight: FIGMA_NAV_ITEM_HEIGHT_PX,
                height: FIGMA_NAV_ITEM_HEIGHT_PX,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: collapsed ? 0 : 40,
                  justifyContent: 'center',
                }}
              >
                {item.icon}
              </ListItemIcon>
              {!collapsed && <ListItemText primary={label} />}
            </ListItemButton>
          );

          return (
            <ListItem key={item.textKey} disablePadding sx={{ display: 'block' }}>
              {collapsed ? (
                <Tooltip title={label} placement="right">
                  {button}
                </Tooltip>
              ) : (
                button
              )}
            </ListItem>
          );
        })}
      </List>
      <List dense>
        <ListItem disablePadding sx={{ display: 'block' }}>
          {collapsed ? (
            <Tooltip title={t('nav.about')} placement="right">
              <ListItemButton sx={{ justifyContent: 'center', px: 1 }}>
                <ListItemIcon sx={{ minWidth: 0, justifyContent: 'center' }}>
                  <InfoRoundedIcon />
                </ListItemIcon>
              </ListItemButton>
            </Tooltip>
          ) : (
            <ListItemButton sx={{ px: 2 }}>
              <ListItemIcon sx={{ minWidth: 40, justifyContent: 'center' }}>
                <InfoRoundedIcon />
              </ListItemIcon>
              <ListItemText primary={t('nav.about')} />
            </ListItemButton>
          )}
        </ListItem>
      </List>
    </Stack>
  );
}
