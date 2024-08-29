import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { AppBar, Box, IconButton, Toolbar, Tooltip, Badge, Switch } from '@mui/material';
import { LightTooltip } from './Helpers/Tooltip';
import { UserCircle as UserCircleIcon } from '../icons/user-circle';
import FormSwitch from './forms/Switch';
import { AccountPopover } from './account-popover';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { helpTourCookie, cookies } from '../utils/cookies';
import { theme } from '../theme';
import Tour from './Tour';
import { DashboardSidebarItems } from './TourSteps/MenuStep';
import NotificationsIcon from '@mui/icons-material/Notifications';
import KeyboardCapslockIcon from '@mui/icons-material/KeyboardCapslock';
import { DecryptUser } from '../config/Crypt';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const DashboardNavbarRoot = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[3]
}));

export const DashboardNavbar = (props) => {
  const { onSidebarOpen, ...other } = props;
  const settingsRef = useRef(null);

  let steps = DashboardSidebarItems

  const [openAccountPopover, setOpenAccountPopover] = useState(false);
  const [helpEnabled, setHelpEnabled] = useState(false);

  useEffect(() => {
    const helpCookie = document.cookie.split(';').find(cookie => cookie.trim().startsWith('help='));
    if (helpCookie) {
      setHelpEnabled(true);
    }
  }, []);

  const setHelpCookie = (enabled) => {
    const expirationDate = new Date();
    expirationDate.setTime(expirationDate.getTime() + (12 * 60 * 60 * 1000));

    if (enabled) {
      document.cookie = `help=true; expires=${expirationDate.toUTCString()}; path=/`;
    } else {
      document.cookie = "help=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    }
  };

  const handleSwitchChange = (event) => {
    const enabled = event.target.checked;
    setHelpEnabled(enabled);
    setHelpCookie(enabled);
  };

  const User = DecryptUser()
  const verifcationRole = User.role[0].pivot.role_id === 1

  return (
    <>
      <DashboardNavbarRoot
        sx={{
          left: {
            lg: 280
          },
          width: {
            lg: 'calc(100% - 280px)'
          }
        }}
        {...other}>
        <Toolbar
          disableGutters
          sx={{
            minHeight: 64,
            left: 0,
            px: 2
          }}
        >
          <Tour steps={steps} />
          <IconButton
            onClick={onSidebarOpen}
            sx={{
              display: {
                xs: 'inline-flex',
                lg: 'none'
              }
            }}
          >
            <MenuIcon fontSize="small" />
          </IconButton>

          <Box sx={{ flexGrow: 1 }} />
          <Tooltip title="Contacts">
            <IconButton sx={{ ml: 1 }}>
            </IconButton>
          </Tooltip>
          <LightTooltip title={helpEnabled ? 'Desactivar tour' : 'Activar tour'} placement="bottom">
            <div>
              <Switch checked={helpEnabled} onChange={handleSwitchChange} />
            </div>
          </LightTooltip>
          <LightTooltip title="Desplegar" placement="bottom">
            <IconButton
              onClick={() => setOpenAccountPopover(true)}
              ref={settingsRef}
              sx={{
                cursor: 'pointer',
                height: 40,
                width: 40,
                ml: 1
              }}
            >
              <KeyboardArrowDownIcon sx={{ color: theme.palette.primary.main }} fontSize='large' />
            </IconButton>
          </LightTooltip>
          {verifcationRole ?
            <LightTooltip title="Notificaciones" placement="bottom">
              <IconButton
                // disabled
                onClick={() => setOpenAccountPopover(true)}
                ref={settingsRef}
                sx={{
                  cursor: 'pointer',
                  height: 40,
                  width: 40,
                  ml: 1
                }}
              >
                <NotificationsIcon sx={{ color: "gray" }} fontSize='large' />
              </IconButton>
            </LightTooltip>
            : null}
        </Toolbar>
      </DashboardNavbarRoot>
      <AccountPopover
        anchorEl={settingsRef.current}
        open={openAccountPopover}
        onClose={() => setOpenAccountPopover(false)}
      />
    </>
  );
};

DashboardNavbar.propTypes = {
  onSidebarOpen: PropTypes.func
};

