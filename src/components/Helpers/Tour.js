import { useState, useEffect } from "react";
import Joyride from "react-joyride";
import cookies from "../../utils/cookies"
const Tour = (formSwitch, steps) => {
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
    steps: steps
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
