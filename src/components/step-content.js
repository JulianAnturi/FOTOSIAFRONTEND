import * as Yup from 'yup';
import * as React from 'react';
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
import { Button, Typography, TextField, Container, Box, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { useFormik } from 'formik';
import Alert from '@mui/material/Alert';
import axios from 'axios';
import Page1Content from '../components/step-content-pages/page1';
import Page2Content from '../components/step-content-pages/page2';
import Router from 'next/router';
import SendIcon from '@mui/icons-material/Send';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

// import { useUtils } from '@mui/x-date-pickers/internals';

const updateStep = async (e) => {
  e.preventDefault();

}
const createDetalleMisionLog = async (e) => {
  e.preventDefault()
  try {
    const response = await axios.post('http://127.0.0.1:8000/api/detalle-misiones-log');
    setShowNextButton(true)
    console.log(response)

  } catch (err) {
    console.log(err)
  }
}

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  //posicionamiento de la barra superior
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
  },
  //color de la barra superior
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
export default function CustomizedSteppers(props) {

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
  const [formMision, setFormMision] = React.useState({});

  const handleShowNextButtonChange = (newValue) => {
    setShowNextButton(newValue);
  };
  const handleCardClick = (productId) => {
    setSelectedProductId(productId);
    setFormMision(prevState => ({ ...prevState, modeloId: productId }));
    console.log(productId)
  };

  //pagina 2
  const [selectedProductId, setSelectedProductId] = React.useState(null);

  const [step, setStep] = React.useState(0);
  const [etiquetas, setEtiquetas] = React.useState({});
  const [showNextButton, setShowNextButton] = React.useState(false);
  const [misionCreated, setMisionCreated] = React.useState([]);
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = React.useState([]);
  const [etiquetasLogica, setEtiquetasLogica] = React.useState([]);
  const [detallesMisiones, setDetallesMisiones] = React.useState({});
  const [message, setMessage] = React.useState('');
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    setMisionCreated(prevState => ({
      ...prevState,
      ...etiquetasSeleccionadas.reduce((acc, etiquetaId, index) => {
        acc[`etiquetas${index + 1}`] = etiquetaId;
        return acc;
      }, {})
    }));
  }, [etiquetasSeleccionadas])


  const handleCheckboxChange = (event) => {
    const { name, checked } = event.target;
    const etiquetaId = parseInt(name.substr(8));

    // Actualizar etiquetasSeleccionadas y luego ejecutar la lógica
    setEtiquetasSeleccionadas((prevEtiquetasSeleccionadas) => {
      let nuevasEtiquetasSeleccionadas;
      if (checked) {
        nuevasEtiquetasSeleccionadas = [...prevEtiquetasSeleccionadas, etiquetaId];
      } else {
        nuevasEtiquetasSeleccionadas = prevEtiquetasSeleccionadas.filter(id => id !== etiquetaId);
      }

      const tercerObjeto = {};

      // Iterar sobre los valores de nuevasEtiquetasSeleccionadas
      for (const idAFiltrar of nuevasEtiquetasSeleccionadas) {
        // Filtrar el primer objeto usando el id actual
        const objetosFiltrados = etiquetas.filter(item => item.id === idAFiltrar);
        // Añadir los objetos filtrados al tercer objeto
        tercerObjeto[`etiquetas${idAFiltrar}`] = objetosFiltrados;
      }
      /*       if (Object.keys(tercerObjeto).length === 0) {
              setShowNextButton(false)
            } else {
              setShowNextButton(true)

            } */
      setEtiquetasLogica(tercerObjeto);
      // console.log(etiquetasSeleccionadas.length > 0)


      // Retornar las nuevas etiquetas seleccionadas
      return nuevasEtiquetasSeleccionadas;
    });
  };


  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };


  return (
    <Stack sx={{ width: '100%' }} spacing={4}>
      {/* stepper Superior  */}

      <Stepper alternativeLabel activeStep={step} connector={<QontoConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel StepIconComponent={QontoStepIcon}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {/* stepper inferior */}
      <Stepper alternativeLabel activeStep={step} connector={<ColorlibConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel StepIconComponent={ColorlibStepIcon}>{label}</StepLabel>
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
      /*         message=''
              setMessage={setMessage} */
      />}
      {step === 2 && <Page3Content />}
      {step === 3 && <Page4Content />}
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
              /*              switch (step) {
                             case 1:
                               brake;
                             case valor2:
                               //Declaraciones ejecutadas cuando el resultado de expresión coincide con el valor2
                               [break;]
                             ...
                             case valorN:
                               //Declaraciones ejecutadas cuando el resultado de expresión coincide con valorN
                               [break;]
                             default:
                               //Declaraciones ejecutadas cuando ninguno de los valores coincide con el valor de la expresión
                               [break;]
                           } */
              setStep(prev => prev + 1)
              setShowNextButton(false);
              // console.log('formMisios:', formMision)
            }
            }>
            <NavigateNextIcon /> Siguiente
          </Button>)}

      </Box>
    </Stack>
  );



  function Page3Content() {


    const getEtiquetas = async (modelo) => {

      try {
        const etiquetasdata = await axios.get(`http://127.0.0.1:8000/api/etiquetas/modelo/1`);
        setEtiquetas(etiquetasdata.data);
        // console.log('funcionó: ',etiquetasdata.data)

      } catch (err) {
        console.error('error al obtener los datos', err);
      }
    }
    if (Object.keys(etiquetas).length === 0) {
      getEtiquetas(formMision.modeloId)
    }


    return (
      <>
        <Typography
          sx={{ m: 1 }}
          variant="h4"
        >
          Etiquetas
        </Typography>
        <Container maxWidth={false}>
          <Box sx={{ pt: 3 }} key="etiquetas">

            {etiquetas && etiquetas.length > 0 && (
              etiquetas.map((item, index) => (
                <div key={index}>
                  <input
                    type="checkbox"
                    checked={etiquetasSeleccionadas.includes(item.id)}
                    onChange={handleCheckboxChange}
                    name={`etiqueta${index + 1}`}
                    value={item.id}
                  />
                  {item.nombre}
                </div>
              ))
            )}

          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              pt: 3
            }}

          >

            {/*           <Pagination
            color="primary"
            count={3}
            size="small"
          /> */}
          </Box>

          {!showNextButton && (

            <Button onClick={async (e) => {
              e.preventDefault()
              try {
                if (etiquetasSeleccionadas.length > 0) {

                  const response = await axios.post('http://127.0.0.1:8000/api/detalle-misiones', misionCreated);

                  // ________________________________________________________-aqui
                  let misionIde = response.data.detallesmisiones;
                  console.log('hit this', misionIde)
                  // console.log('HIT THIS' , response.data.detallesmisiones)
                  // console.log('HIT THIS' , response)
                  console.log('HIT THIS', response)
                  showMessage(response.data.message)
                  let detalleMisionesDatos = {
                    'misionId': misionIde[0].misionId,
                  }

                  misionIde.forEach((elemento, indice) => {
                    detalleMisionesDatos["detalleMision" + indice] = elemento.id.toString();
                  });
                  setDetallesMisiones(detalleMisionesDatos)
                  console.log(detalleMisionesDatos);

                  // console.log(response);

                  setShowNextButton(true)
                } else {
                  setError('por favor seleccione al menos una etiqueta')
                  setTimeout(() => { setError('') }, 5000)
                }

              } catch (err) {
                console.log(err)
              }

            }}
              variant='contained'
              color='success'>
              Enviar
            </Button>
          )}

        </Container>
      </>


    )
  }
  function Page4Content() {
    const etiquetasUnicas = Object.keys(etiquetasLogica)
    const initialValues = etiquetasUnicas.reduce((acc, etiqueta, index) => {
      const objeto = etiquetasLogica[etiqueta];
      const fieldNameLogica = `logica${index}`;
      const fieldNameCantidad = `cantidad${index}`;

      // acc[fieldNameLogica] = objeto[0].logica;
      acc[fieldNameCantidad] = 0;
      acc[fieldNameLogica] = 1;


      return acc;
    }, {});
    // console.log(misionCreated);
    const formik = useFormik({
      initialValues: initialValues,
      onSubmit: (e, values) => {
        // createDetalleMisionLog
        e.preventDefault();
        console.log('desde formik');

      },
    });

    return (
      <>

        <Typography
          sx={{ m: 1 }}
          variant="h4"
        >
          Lógica de etiquetas
        </Typography>
        <Container maxWidth={false}>
          <form>
            <Box sx={{ pt: 3 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Etiquetas</TableCell>
                    <TableCell>Lógica</TableCell>
                    <TableCell>Cantidad</TableCell>
                    <TableCell>Explicación</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {Object.entries(etiquetasLogica).map(([etiqueta, objetos], index) => (
                    <TableRow key={index}>


                      <TableCell>{objetos[0].nombre}</TableCell>
                      <TableCell>
                        <TextField
                          fullWidth
                          label="Lógica"
                          name={`logica${index}`}
                          required
                          select
                          SelectProps={{ native: true }}
                          onChange={formik.handleChange}
                          value={formik.values[`logica${index}`]}
                          variant="outlined"
                        >
                          {/* <option value=""></option> */}
                          <option value="1">Mayor</option>
                          <option value="2">Menor</option>
                          <option value="3">Igual</option>
                          <option value="4">Mayor o Igual</option>
                          <option value="5">Menor o Igual</option>
                          <option value="6">Verdadero</option>
                          <option value="7">Falso</option>
                          <option value="8">Esquemas</option>
                          <option value="9">Contar entrepaños</option>
                        </TextField>
                      </TableCell>
                      <TableCell>
                        <TextField
                          fullWidth
                          label="Cantidad"
                          name={`cantidad${index}`}
                          type="number"
                          onChange={formik.handleChange}
                          value={formik.values[`cantidad${index}`]}
                          variant="outlined"
                        />

                      </TableCell>
                      <TableCell>
                        <TextField
                          fullWidth
                          label="Explicación"
                          name={`explicacion${index}`}
                          multiline
                          rows={3}
                          onChange={formik.handleChange}
                          value={formik.values[`explicacion${index}`]}
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                pt: 3
              }}
            >
            </Box>
            <Button
              onClick={async (e) => {
                let values = formik.values
                // values.misionId = misionId
                console.log(values)
                const returnedTarget = Object.assign(values, detallesMisiones);
                console.log('hit this', returnedTarget);
                e.preventDefault()
                try {
                  console.log(detallesMisiones)
                  const response = await axios.post('http://127.0.0.1:8000/api/detalle-misiones-log', returnedTarget);
                  showMessage(response.data.mensaje)
                  if (response.data.mensaje) {
                    Router.push('/misiones');
                  }

                } catch (err) {
                  console.log(err)
                }

              }}
              variant='contained'

              color='success'>
              <SendIcon />
              enviar
            </Button>
          </form>

        </Container>
      </>
    )
  }
}