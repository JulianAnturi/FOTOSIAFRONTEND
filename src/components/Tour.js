import { useState, useEffect } from "react";
import Joyride from "react-joyride";
import { cookies } from "../utils/cookies";
const Tour = (formSwitch) => {
  const [help, setHelp] = useState(false);

  useEffect(() => {
    if (cookies.get('help')) {
      setHelp(true);
    } else {
      setHelp(false);
    }
  }, [formSwitch]);

  const DashboardSidebarItems = {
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
  }
  return (
    <>
      {help && (
        <Joyride
          styles={{
            options: {
              zIndex: 1200,
            },
          }}
          continuous
          run={true}
          steps={DashboardSidebarItems.steps}
          hideCloseButton
          scrollToFirstStep
          showSkipButton
          showProgress
          locale={{ skip: <strong>Saltar</strong>, next: 'Siguiente', back: 'Atrás', close: 'Cerrar', last: 'Cerrar' }}
        />
      )}
    </>
  )
};

export default Tour;
