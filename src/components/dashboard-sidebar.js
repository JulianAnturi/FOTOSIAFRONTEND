import { useEffect, useState } from 'react';
import SettingsIcon from '@mui/icons-material/Settings'; // Añade este import para el icono de configuración
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import BusinessIcon from '@mui/icons-material/Business';
import SellIcon from '@mui/icons-material/Sell';
import ImageIcon from '@mui/icons-material/Image';
// import ChartBarIcon from '@mui/icons-material/ChartBarIcon';
// import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedInIcon';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Box, Button, Divider, Drawer, TextField, Typography, useMediaQuery } from '@mui/material';
import { ChartBar as ChartBarIcon } from '../icons/chart-bar';
import { Logo } from './logo';
import { NavItem } from './nav-item';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import { theme } from '../theme/index'
import Axios from '../config/axios';
import Joyride, { STATUS } from 'react-joyride'

const items = [
  {
    href: '/',
    icon: (<ChartBarIcon  fontSize='lage' />),
    title: 'Dashboard',
    id: 'dashboard'
  },
  {
    href: '/misiones',
    icon: (<AssignmentTurnedInIcon  fontSize='lage' />),
    title: 'Misiones',
    id: 'misiones',
  },
  {
    href: '/imagenes',
    icon: (<ImageIcon  fontSize='lage' />),
    title: 'Imágenes',
    id: 'imagenes',
  },

  {
    icon: (<SettingsIcon  fontSize='lage' />),
    title: 'Configuración',
    id: 'configuracion',
    children: [
      {
        href: '/empresas',
        icon: (<BusinessIcon  fontSize='lage' />),
        id: 'empresas',
        title: 'Empresas'
      },
      {
        href: '/modelos',
        icon: (<ModelTrainingIcon  fontSize='lage' />),
        id: 'modelos',
        title: 'Modelos'
      },
      {
        href: '/etiquetas',
        icon: (<SellIcon  fontSize='lage' />),
        id: 'etiquetas',
        title: 'Etiquetas'
      },
      {
        href: '/productos',
        icon: (<ShoppingBagIcon  fontSize='lage' />),
        id: 'productos',
        title: 'Productos'
      },
    ]
  },
];

export const DashboardSidebar = (props) => {

  const [help, setHelp] = useState(false);
  const [empresa, setEmpresa] = useState();
  const colors = theme.palette;
  const primary = colors.primary.main;
  const primaryLigth = colors.primary.light;


  const { open, onClose } = props;
  const router = useRouter();
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'), {
    defaultMatches: true,
    noSsr: false
  });

  useEffect(() => {
    const helpCookie = document.cookie.split(';').find(cookie => cookie.trim().startsWith('help='));
    if (helpCookie) {
      setHelp(true);
    }
    const empresa = JSON.parse(localStorage.getItem('user'));
    if (!empresa || !empresa.empresaId) return; // Asegúrate de que los datos necesarios están disponibles
  
    const fetchEmpresa = async () => {
      const res = await Axios.get(`empresas/${empresa.empresaId}`);
      setEmpresa(res.data.nombre);
    };
  
    fetchEmpresa();
  
    const handleLoad = () => {
      const dashboard = document.getElementById('dashboard');
      console.log(dashboard);
    };
  
    window.onload = handleLoad;
  
    // Limpiar el efecto para remover el manejador onload
    return () => {
      window.onload = null;
    };
  }, []);
  console.log(help);

  useEffect(() => {
      
  }, [router.isReady, open, onClose]); // Incluye todas las dependencias relevantes
  const [{ run, steps }, setState] = useState({
    run: help,
    steps: [
      {
        content: <div> <h2>Bienvenido a VisionBit!</h2><p>En esta aplicación trabajamos para reconocer los productos de tu empresa  </p> </div>,
        placement: 'center',
        target: 'body'
      },
      {
        content: <div><h2>Dashboard</h2><p>Aquí podrás encontrar todas las estadísticas que tu empresa lleva a cabo. </p> </div>,
        placement: 'right',
        target: '#dashboard'
      },
      {
        content: <div><h2>Misiones</h2><p>Aquí podrás encontrar las todas las misiones y crearlas. </p> </div>,
        placement: 'right',
        target: '#misiones'
      },
      {
        content: <div><h2>Imágenes</h2><p>Aquí podrás encontrar el estatus de tus imágenes, el veredicto y la misión a la que pertenece. </p> </div>,
        placement: 'right',
        target: '#imagenes'
      },
      {
        content: <div><h2>Configuración</h2><p>Estas son las configuraciones administrativas</p> </div>,
        placement: 'right',
        target: '#configuracion'
      },
      {
        content: <div><h2>empresas</h2><p>Aquí podrás encontrar todas las empresas</p> </div>,
        locale: { skip: <strong>Saltar</strong> },
        placement: 'right',
        target: '#empresas'
      },
      {
        content: <div><h2>etiquetas</h2><p>Aquí podrás encontrar todas las etiquetas </p> </div>,
        locale: { skip: <strong>Saltar</strong> },
        placement: 'right',
        target: '#etiquetas'
      },
      {
        content: <div><h2>modelos</h2><p>Aquí podrás encontrar todas los modelos </p> </div>,
        locale: { skip: <strong>Saltar</strong> },
        placement: 'right',
        target: '#modelos'
      },
    ],
  });
  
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
          {help &&  (

            <Joyride
            styles={{
              options: {
                zIndex: 101, // Asegúrate de que este valor es más alto que cualquier otro z-index en tu app
              },
            }}
            continuous
            run={true}
            steps={steps}
            hideCloseButton
            scrollToFirstStep
            showSkipButton
            showProgress
            locale={{ skip:<strong>Saltar</strong>, next: 'Siguiente', back: 'Atrás', close: 'Cerrar', last: 'Cerrar'}}
            />
          )}
          <Box sx={{ p: 3, position: 'relative' }}>
            <NextLink
              href="/"
              passHref
            >
              <Logo color="#fff"
                sx={{
                  height: 62,
                  width: 62,
                  // backgroundColor: '#000',
                }}
              />
            </NextLink>
            <Typography sx={{ fontSize: 25, textDecoration: 'none', position: 'absolute', left: '100px', top: '35px' }}>
              VisionBit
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
                  sx={{ textTransform: 'capitalize' }}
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
            <div key={item.id} id={item.id}>
              <NavItem
                icon={item.icon}
                href={item.href}
                title={item.title}
                children={item.children}
                />
            </div>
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
            backgroundColor: '#000',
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