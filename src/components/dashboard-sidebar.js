import { useEffect, useState } from 'react';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import SettingsIcon from '@mui/icons-material/Settings'; // Añade este import para el icono de configuración
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import BusinessIcon from '@mui/icons-material/Business';
import SellIcon from '@mui/icons-material/Sell';
import ImageIcon from '@mui/icons-material/Image';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import PropTypes from 'prop-types';
import { Box, Divider, Drawer, Typography, useMediaQuery } from '@mui/material';
import { ChartBar as ChartBarIcon } from '../icons/chart-bar';
import { NavItem } from './nav-item';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import { theme } from '../theme/index'
import CropFreeIcon from '@mui/icons-material/CropFree';
import TerminalIcon from '@mui/icons-material/Terminal';
import { DecryptData, DecryptUser } from '../config/Crypt';
import img from '../../public/static/images/logo/logoBit.png';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
// import { DashboardSidebarItems } from './Helpers/steps/Steps';
// import DashboardSidebarItems from '../components/Helpers/Tour'

const User = DecryptUser()

const items = [
  {
    href: '/',
    icon: (<ChartBarIcon fontSize='lage' />),
    title: 'Dashboard',
    id: 'dashboard'
  },
  {
    href: '/misiones',
    icon: (<AssignmentTurnedInIcon fontSize='lage' />),
    title: 'Misiones',
    id: 'misiones',
  },
  {
    href: '/imagenes',
    icon: (<ImageIcon fontSize='lage' />),
    title: 'Imágenes',
    id: 'imagenes',
  },
  {
    href: '/usuarios',
    icon: (<PeopleAltIcon fontSize='lage' />),
    id: 'users',
    title: 'Usuarios'
  },
  {
    href: '/ruteros',
    icon: (<PeopleAltIcon fontSize='lage' />),
    id: 'routers',
    title: 'Ruteros'
  },
  {
    icon: (<SettingsIcon fontSize='lage' />),
    title: 'Configuración',
    id: 'configuracion',
    children: [
      {
        href: '/empresas',
        icon: (<BusinessIcon fontSize='lage' />),
        id: 'empresas',
        title: 'Empresas'
      },
      {
        href: '/modelos',
        icon: (<ModelTrainingIcon fontSize='lage' />),
        id: 'modelos',
        title: 'Modelos'
      },
      {
        href: '/etiquetas',
        icon: (<SellIcon fontSize='lage' />),
        id: 'etiquetas',
        title: 'Etiquetas'
      },
      {
        href: '/productos',
        icon: (<ShoppingBagIcon fontSize='lage' />),
        id: 'productos',
        title: 'Productos'
      },
      {
        href: '/logs',
        icon: (<TerminalIcon fontSize='lage' />),
        id: 'logs',
        title: 'logs'
      },

    ],
  },
  {
    icon: (<FitnessCenterIcon fontSize='lage' />),
    href: 'entrenamiento',
    title: 'entrenamiento',
    id: 'entrenamientos',
    // children: [
    //   {
    //     href: '/enttrenamiento',
    //     icon: (<FitnessCenterIcon fontSize='lage' />),
    //     id: 'entrenamiento',
    //     title: 'Entrenamiento'
    //   }

    // ],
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
  const [sidebarItems, setSidebarItems] = useState([]);

  useEffect(() => {
    let item = localStorage.getItem('user');
    const user = JSON.parse(DecryptData(item));

    setEmpresa(user.empresa.nombre);
    const helpCookie = document.cookie.split(';').find(cookie => cookie.trim().startsWith('help='));
    if (helpCookie) {
      setHelp(true);
    }
    if (user.role[0].id == 1) {
      setSidebarItems(items.slice(0, -1));
    } else if (user.role[0].id != 4 ){
      setSidebarItems(items.slice(0, -2));
      
    }else if (user.role[0].id == 4){
      setSidebarItems(items)
    }
    console.log(items)

    // Limpiar el efecto para remover el manejador onload
    return () => {
      window.onload = null;
    };
  }, []);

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
        content: <div><h2>Empresas</h2><p>Aquí podrás encontrar todas las empresas</p> </div>,
        locale: { skip: <strong>Saltar</strong> },
        placement: 'right',
        target: '#empresas'
      },
      {
        content: <div><h2>Etiquetas</h2><p>Aquí podrás encontrar todas las etiquetas </p> </div>,
        locale: { skip: <strong>Saltar</strong> },
        placement: 'right',
        target: '#etiquetas'
      },
      {
        content: <div><h2>Modelos</h2><p>Aquí podrás encontrar todas los modelos </p> </div>,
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


          <Box sx={{ p: 3, position: 'relative' }}>
            <NextLink
              href="/"
              passHref
            >
              <img src={img.src} alt='logo-vision' style={{ width: '67%' }} />
            </NextLink>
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
          {sidebarItems.map((item) => (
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
