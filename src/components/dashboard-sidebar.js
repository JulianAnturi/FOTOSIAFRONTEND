import { useEffect, useState } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Box, Button, Divider, Drawer, TextField, Typography, useMediaQuery } from '@mui/material';
import { ChartBar as ChartBarIcon } from '../icons/chart-bar';
import BusinessIcon from '@mui/icons-material/Business';
import { Selector as SelectorIcon } from '../icons/selector';
import { Logo } from './logo';
import { NavItem } from './nav-item';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import SellIcon from '@mui/icons-material/Sell';
import ImageIcon from '@mui/icons-material/Image';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import {theme} from '../theme/index'
import axios from 'axios';


const items = [
  {
    href: '/',
    icon: (<ChartBarIcon fontSize="small" />),
    title: 'Dashboard'
  },
  {
    href: '/imagenes',
    icon: (<ImageIcon fontSize="small" />),
    title: 'Imagenes'
  },
  // {
  //   href: '/customers',
  //   icon: (<UsersIcon fontSize="small" />),
  //   title: 'Customers'
  // },
  {
    href: '/empresas',
    icon: (<BusinessIcon fontSize="small" />),
    title: 'Empresas'
  },
  {
    href: '/misiones',
    icon: (<AssignmentTurnedInIcon fontSize="small" />),
    title: 'Misiones'
  },
  {
    href: '/etiquetas',
    icon: (<SellIcon fontSize="small" />),
    title: 'Etiquetas'
  },
  //  {
  //   href: '/products',
  //   icon: (<ShoppingBagIcon fontSize="small" />),
  //   title: 'Products'
  // },
  // {
  //   href: '/account',
  //   icon: (<UserIcon fontSize="small" />),
  //   title: 'Account'
  // },
  // {
  //   href: '/settings',
  //   icon: (<CogIcon fontSize="small" />),
  //   title: 'Settings'
  // }, 
  // {
  //   href: '/login',
  //   icon: (<LockIcon fontSize="small" />),
  //   title: 'Login'
  // },
  // {
  //   href: '/register',
  //   icon: (<UserAddIcon fontSize="small" />),
  //   title: 'Register'
  // },
  {
    href: '/modelos',
    icon: (<ModelTrainingIcon fontSize="small" />),
    title: 'Modelos'
  }
];

export const DashboardSidebar = (props) => {
  const [empresa, setEmpresa] = useState();
  const colors = theme.palette;
  const primary = colors.primary.main;
  const primaryLigth = colors.primary.light;

  const { open, onClose } = props;
  const router = useRouter();
  const hover = 'rgba(255, 255, 255, 0.04)'
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'), {
    defaultMatches: true,
    noSsr: false
  });

  useEffect(()=>{
    const empresa = JSON.parse(localStorage.getItem('user'));
    const empresaId = empresa.empresaId;
    console.log(empresa.empresaId);
    const fetchEmpresa = async () =>{
      const res = await axios.get(`http://127.0.0.1:8000/api/empresas/${empresaId}`);
      console.log(res.data.nombre);
      setEmpresa(res.data.nombre);

    }
    fetchEmpresa();
  },[]);
  useEffect(
    () => {
      if (!router.isReady) {
        return;
      }

      if (open) {
        onClose?.();
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.asPath]
  );

  const content = (
    <>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          backgroundColor: primary
        }}
      >
        <div>
          <Box sx={{ p: 3, position: 'relative' }}>
            <NextLink
              href="/"
              passHref
            >
              <Logo
                sx={{
                  height: 42,
                  width: 42
                }}
              />
            </NextLink>
            <Typography sx={{ fontSize: 15, textDecoration: 'none', position: 'absolute', left: '80px', top: '35px' }}>
              Ai Fotos
            </Typography>
          </Box>
          <Box sx={{ px: 2 }}>
            <Box
              sx={{
                alignItems: 'center',
                backgroundColor: primaryLigth,
                display: 'flex',
                justifyContent: 'space-between',
                px: 3,
                py: '11px',
                borderRadius: 1
              }}
            >
              <div>
                <Typography
                  color="inherit"
                  variant="subtitle1"
                >
                  {empresa}
                </Typography>
{/* 
                <Typography
                  color="neutral.400"
                  variant="body2"
                >
                  Postobon
                  {' '}
                  : Premium
                </Typography> */}
              </div>
            </Box>
          </Box>
        </div>
        <Divider
          sx={{
            my: 3
          }}
        />
        <Box sx={{ flexGrow: 1 }}>
          {items.map((item) => (
            <NavItem
              key={item.title}
              icon={item.icon}
              href={item.href}
              title={item.title}
            />
          ))}
        </Box>
        <Divider sx={{ borderColor: '#2D3748' }} />

      </Box>
    </>
  );

  if (lgUp) {
    return (
      <Drawer
        anchor="left"
        open
        PaperProps={{
          sx: {
            backgroundColor: 'neutral.900',
            color: '#FFFFFF',
            width: 280
          }
        }}
        variant="permanent"
      >
        {content}
      </Drawer>
    );
  }

  return (
    <Drawer
      anchor="left"
      onClose={onClose}
      open={open}
      PaperProps={{
        sx: {
          backgroundColor: 'neutral.900',
          color: '#FFFFFF',
          width: 280
        }
      }}
      sx={{ zIndex: (theme) => theme.zIndex.appBar + 100 }}
      variant="temporary"
    >
      {content}
    </Drawer>
  );
};

DashboardSidebar.propTypes = {
  onClose: PropTypes.func,
  open: PropTypes.bool
};
