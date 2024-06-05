import { useState, useEffect } from "react";
import Cookies from "universal-cookie";
import Joyride from 'react-joyride';

const Tour = ({steps}) => {
  const cookies = new Cookies();
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const checkCookie = () => {
      if (cookies.get('help')) {
        setHelp(true);
      } else {
        setHelp(false);
      }
    };
    checkCookie();

    const interval = setInterval(checkCookie, 3000);
    return () => clearInterval(interval);
  }, []);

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
          steps={steps}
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
