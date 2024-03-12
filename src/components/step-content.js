import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Check from '@mui/icons-material/Check';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import VideoLabelIcon from '@mui/icons-material/VideoLabel';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import { Button, Box } from '@mui/material';
import Alert from '@mui/material/Alert';
import axios from 'axios';
import Page1Content from '../components/step-content-pages/page1';
import Page2Content from '../components/step-content-pages/page2';
import { Page3Content } from '../components/step-content-pages/page3'
import { Page4Content } from './step-content-pages/page4';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderTopWidth: 3,
    borderRadius: 1,
  },
}));

const QontoStepIconRoot = styled('div')(({ theme, ownerState }) => ({
  color: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#eaeaf0',
  display: 'flex',
  height: 22,
  alignItems: 'center',
  ...(ownerState.active && {
    color: '#784af4',
  }),
  '& .QontoStepIcon-completedIcon': {
    color: '#784af4',
    zIndex: 1,
    fontSize: 18,
  },
  '& .QontoStepIcon-circle': {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: 'currentColor',
  },
}));

function QontoStepIcon(props) {
  const { active, completed, className } = props;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Check className="QontoStepIcon-completedIcon" />
      ) : (
        <div className="QontoStepIcon-circle" />
      )}
    </QontoStepIconRoot>
  );
}

QontoStepIcon.propTypes = {
  /**
   * Whether this step is active.
   * @default false
   */
  active: PropTypes.bool,
  className: PropTypes.string,
  /**
   * Mark the step as completed. Is passed to child components.
   * @default false
   */
  completed: PropTypes.bool,
};

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: { // Suponiendo que 'active' es el estado para el primer conector
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient(95deg, rgb(0,255, 0) 0%, rgb(0,255, 0) 50%, rgb(0,255, 0) 100%)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        // Para el primer conector completado, usa rojo a amarillo
        'linear-gradient(95deg, rgb(0, 200,0) 0%, rgb(0, 220,0)50%, rgb(0, 250, 0)100%)',
      // Si necesitas un control más granular para cada conector, considera agregar clases adicionales o lógica para cambiar estos estilos dinámicamente.
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 10,
    border: 0,
    backgroundColor:
      theme.palette.mode === 'dark' ? theme.palette.grey[800] : '#eaeaf0',
    borderRadius: 1,
  },
}));

//estilos de lo iconos
const ColorlibStepIconRoot = styled('div')(({ theme, ownerState }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? theme.palette.grey[700] : '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...(ownerState.active && {
    backgroundImage:
      'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
    boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
  }),
  ...(ownerState.completed && {
    backgroundImage:
      'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
  }),
}));

function ColorlibStepIcon(props) {
  const { active, completed, className } = props;

  const icons = {
    1: <SettingsIcon />,
    2: <GroupAddIcon />,
    3: <VideoLabelIcon />,
  };

  return (
    <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

ColorlibStepIcon.propTypes = {
  /**
   * Whether this step is active.
   * @default false
   */
  active: PropTypes.bool,
  className: PropTypes.string,
  /**
   * Mark the step as completed. Is passed to child components.
   * @default false
   */
  completed: PropTypes.bool,
  /**
   * The label displayed in the step icon.
   */
  icon: PropTypes.node,
};


const steps = ['Mision', 'Modelo', 'Etiquetas', 'Lógica'];
export default function CustomizedSteppers({ activeStep, mision }) {

  const showMessage = (message) => {
    setMessage(message)
    setTimeout(() => {
      setMessage('');
    }, 5000)
  }

  const showError = (error) => {
    setError(error)
    setTimeout(() => {
      setError('');
    }, 5000)
  }

  //pagina 1
  //formMision tambien interactua con la pagina 2
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [step, setStep] = useState(0);
  const [etiquetas, setEtiquetas] = useState({});
  const [showNextButton, setShowNextButton] = useState(false);
  const [misionCreated, setMisionCreated] = useState({});
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState([]);
  const [etiquetasLogica, setEtiquetasLogica] = useState([]);
  const [detallesMisiones, setDetallesMisiones] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [response, setResponse] = useState([]);
  const [formMision, setFormMision] = useState({});
  const [stepBack,setStepBack] = useState(0);

  const handleShowNextButtonChange = (newValue) => {
    setShowNextButton(newValue);
  };

  const StepperManager = (index) => {
    if (index < step) {
      if(index == 2){

      }
      setStep(index);
      console.log(index);
      console.log(misionCreated)
    }
    setStepBack(1);
  }
  //pagina 2


  useEffect(() => {

    let step = parseInt(activeStep);
    if (step > 0) {
      const continueMision = async (misionId) => {
        console.log(mision)
        console.log(step)
        const res = await axios.get(`http://127.0.0.1:8000/api/mision-created/${misionId}`);
        setMisionCreated(res.data[0].misionCreated);
        console.log(res)
        if (step == 2) {
          setEtiquetas()
        }
        setEtiquetasLogica(res.data[2]);
        setDetallesMisiones(res.data[1]);

      }
      parseInt(mision);
      continueMision(mision.misionId);
      setStep(step)
    }
  }, [])



  useEffect(() => {

  }, [response])


  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };


  //StepperManager
  return (
    <Stack sx={{ width: '100%' }} spacing={4}>
      <Stepper alternativeLabel activeStep={step} connector={<ColorlibConnector />}>
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel style={{ cursor: 'pointer' }} onClick={() => StepperManager(index)} StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
          </Step>

        ))}
      </Stepper>

      {step === 0 && <Page1Content
        formMision={formMision}
        setFormMision={setFormMision}
        showNextButton={showNextButton}
        setShowNextButton={handleShowNextButtonChange}
        message={message}
        setMessage={setMessage}

      />}
      {step === 1 && <Page2Content
        formMision={formMision}
        setFormMision={setFormMision}
        selectedProductId={selectedProductId}
        setSelectedProductId={setSelectedProductId}
        setShowNextButton={setShowNextButton}
        setMisionCreated={setMisionCreated}
        showNextButton={showNextButton}
        misionCreated={misionCreated}
      />}

      {step === 2 && misionCreated && <Page3Content

        setEtiquetas={setEtiquetas}
        setDetallesMisiones={setDetallesMisiones}
        setShowNextButton={setShowNextButton}
        setError={setError}
        etiquetas={etiquetas}
        showNextButton={showNextButton}
        misionCreated={misionCreated}
        setMisionCreated={setMisionCreated}
        etiquetasSeleccionadas={etiquetasSeleccionadas}
        setEtiquetasSeleccionadas={setEtiquetasSeleccionadas}
        setEtiquetasLogica={setEtiquetasLogica}
        showError={showError}
        showMessage={showMessage}
      />}
      {step === 3 && <Page4Content
        etiquetasLogica={etiquetasLogica}
        detallesMisiones={detallesMisiones}
        showError={showError}
        showMessage={showMessage}
        setEtiquetasLogica={setEtiquetasLogica}
      />}
      {error && (
        <Alert severity="error">{error}</Alert>
      )}
      {message && (
        <Alert severity="success">{message}</Alert>
      )}
      <Box display="flex" justifyContent="space-around" alignItems="center">


        {showNextButton && (
          <Button
            variant='contained'
            color='primary'
            onClick={() => {
              setStep(prev => prev + 1)
              setShowNextButton(false);
            }
            }>
            <NavigateNextIcon /> Siguiente
          </Button>)}

      </Box>
    </Stack>
  );
}