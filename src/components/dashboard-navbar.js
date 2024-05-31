import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styled from '@emotion/styled';
import { AppBar, Box, IconButton, Toolbar, Tooltip, Badge } from '@mui/material';
import { LightTooltip } from './Helpers/Tooltip';
import { UserCircle as UserCircleIcon } from '../icons/user-circle';
import FormSwitch from './forms/Switch';
import { AccountPopover } from './account-popover';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { helpTourCookie, cookies } from '../utils/cookies';
const DashboardNavbarRoot = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[3]
}));
import { theme } from '../theme';
import Tour from './Tour';

export const DashboardNavbar = (props) => {
  const { onSidebarOpen, ...other } = props;
  const settingsRef = useRef(null);
  const [openAccountPopover, setOpenAccountPopover] = useState(false);
  const [formSwitch, setFormSwith] = useState(false);
  const showNHideTour = () => {

    setFormSwith(!formSwitch);

  };
  useEffect(() => {
    formSwitch ? helpTourCookie() : cookies.remove('help');
  }, [formSwitch]);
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
          <Tour formSwitch={formSwitch} item="DashboardSidebarItems" />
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
          <LightTooltip title={formSwitch ? 'Desactivar tour' : 'Activar tour'} placement="left">
            <div>
              <FormSwitch
                clickFunction={showNHideTour}
                enabled
              />
            </div>
          </LightTooltip>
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
            <ArrowDropDownIcon sx={{ color: theme.palette.primary.main }} fontSize='large' />
          </IconButton>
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

