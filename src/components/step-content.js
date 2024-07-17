import { useState, useEffect } from 'react';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import { Button, Box } from '@mui/material';
import Alert from '@mui/material/Alert';
import axios from 'axios';
import Page1Content from '../components/step-content-pages/page1';
import Page2Content from '../components/step-content-pages/page2';
import { Page32Content } from './step-content-pages/page32';
import { Page4Content } from './step-content-pages/page4';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { ColorlibConnector, ColorlibStepIcon } from '../components/step-content-pages/stylesContet'
import { API } from '../config/links';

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
  const [etiquetas, setEtiquetas] = useState([]);
  const [showNextButton, setShowNextButton] = useState(false);
  const [misionCreated, setMisionCreated] = useState({});
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState([]);
  const [etiquetasLogica, setEtiquetasLogica] = useState([]);
  const [detallesMisiones, setDetallesMisiones] = useState({});
  const [message, setMessage] = useState('');
  const [dataFormStep2, setDataFormStep2] = useState('');
  const [error, setError] = useState('');
  const [formMision, setFormMision] = useState({});
  const [stepBack, setStepBack] = useState(0);

  const handleShowNextButtonChange = (newValue) => {
    setShowNextButton(newValue);
  };


  const StepperManager = (index) => {
    if (index < step) {
      setStep(index);
      setStepBack(index + 1);
    }
  }



  useEffect(() => {

    let step = parseInt(activeStep);
    if (step > 0) {
      const continueMision = async (misionId) => {
        const res = await axios.get(`${API}mision-created/${misionId}`);
        // setDataFormStep2(res.data[0].misionForm)
        setFormMision(res.data[0].misionForm)
        
        setMisionCreated(res.data[0].misionCreated);
        setEtiquetasLogica(res.data[2]);
        setDetallesMisiones(res.data[1]);
      }
      parseInt(mision);
      continueMision(mision.misionId);
      if(stepBack == 0)
        setStep(step)
    }

  }, [stepBack])


  return (
    <>
      <Stack sx={{ width: '100%' }} spacing={4}>
        <Stepper alternativeLabel activeStep={step} connector={<ColorlibConnector />}>
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel style={{ cursor: 'pointer' }} onClick={() => StepperManager(index)} StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        {step === 0 && <Page1Content
          setFormMision={setFormMision}
          showNextButton={showNextButton}
          setShowNextButton={handleShowNextButtonChange}
          message={message}
          setMessage={setMessage}
          setStepBack={setStepBack}
          stepBack={stepBack}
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
          setStepBack={setStepBack}
          stepBack={stepBack}
          dataFormStep2={dataFormStep2}
        />}

        {step === 2 && misionCreated && <Page32Content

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
          setStepBack={setStepBack}
          stepBack={stepBack}
        />}
        {step === 3 && <Page4Content
          etiquetasLogica={etiquetasLogica}
          detallesMisiones={detallesMisiones}
          showError={showError}
          showMessage={showMessage}
          setEtiquetasLogica={setEtiquetasLogica}
          setStepBack={setStepBack}
          stepBack={stepBack}
          etiquetas={etiquetas}
          misionCreated={misionCreated}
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
    </>
  );
}
