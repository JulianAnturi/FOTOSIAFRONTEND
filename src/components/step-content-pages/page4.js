import { useEffect, useState } from 'react';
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
import SendIcon from '@mui/icons-material/Send';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Cookies from 'universal-cookie';
import Router from 'next/router';
import { Receipt } from '@mui/icons-material';
import { keys } from '@mui/system';


//funcion combine Objects before to send 

const formatObjectToSend = (initialValues, mergedObj) => {
    //con esta linea se crea una copia para no modificar el objeto 
    const result = { ...mergedObj }

    //iterando sobre las claves del initialValue
    Object.keys(initialValues).forEach(key => {
        if (key.startsWith('logica')) {
            //comprueba que el objeto mergedObj contenga la logica 
            if (!result.hasOwnProperty(key) || result[key] === undefined) {
                result[key] = initialValues[key];
            };
        }
/*         if (key.startsWith('explicacion')) {
            //comprueba que el objeto mergedObj contenga la explicacion 
            if (!result.hasOwnProperty(key) || result[key] === undefined) {
                result[key] = initialValues[key];
            };
        } */
        if (key.startsWith('cantidad')) {
            //comprueba que el objeto mergedObj contenga la explicacion 
            if (!result.hasOwnProperty(key) || result[key] === undefined) {
                result[key] = initialValues[key];
            };
        }
    });
    return result;
}

// Fuera del componente, declara un componente o función que reciba formik y item como props
const EtiquetaRow = ({ formik, item, index }) => {

    return (

        <TableRow>
            {index > 1}
            <TableCell>{item.nombre}</TableCell>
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
{/*             <TableCell>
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
            </TableCell> */}
        </TableRow>
    )
};

// Dentro de tu componente principal



export function Page4Content({ etiquetasLogica, detallesMisiones, showMessage }) {
    const [datos, setDatos] = useState(0)
    const [cumplimiento, setCumplimiento] = useState('');
    const [incumplimiento, setIncumplimiento] = useState('');
    const [error, setError] = useState(false);

    if (etiquetasLogica) {
        const initialValues = etiquetasLogica.reduce((acc, item, index) => {
            acc[`logica${index}`] = 1; // Valor inicial para lógica
            acc[`cantidad${index}`] = 0; // Valor inicial para cantidad
            // acc[`explicacion${index}`] = ''; // Valor inicial para explicación
            // console.log(acc);
            return acc;
        }, {});
/*         explicacionT = cumplimiento;
        explicacionF = incumplimiento;  */   
        const formik = useFormik({
            initialValues: initialValues,
            onSubmit: values => {
                // Código para manejar la presentación de formulario
            },
        });
        console.log('dataFormik',formik);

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
                                    <TableRow >
                                        <TableCell sx={{color: 'white', backgroundColor: '#ffffff'}}>Etiquetas</TableCell>
                                        <TableCell sx={{color: 'white', backgroundColor: '#ffffff'}}>Lógica</TableCell>
                                        <TableCell sx={{color: 'white', backgroundColor: '#ffffff'}}>Cantidad</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {etiquetasLogica.map((item, index) => (

                                        <EtiquetaRow key={index} formik={formik} item={item} index={index} contador={() => setDatos(prev => prev + 1)} />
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
                        <Container sx={{ margin: 3, display: 'flex', justifyContent: 'center', flexDirection: 'column' }}>
                            <Typography sx={{ textAlign: 'center' }} >
                                Agrega el texto de cumplimiento y de incumplimiento de imagen
                            </Typography>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-evenly',
                                    pt: 3
                                }}
                            >
                                <TextField
                                    id="outlined-basic"
                                    label="Cumplimiento"
                                    variant="outlined"
                                    sx={{ width: '40%' }}
                                    value={cumplimiento}
                                    onChange={(e) => setCumplimiento(e.target.value)}
                                    error={error && !cumplimiento}
                                    helperText={error && !cumplimiento ? 'Campo requerido' : ''}
                                />
                                <TextField
                                    id="outlined-basic"
                                    label="Incumplimiento"
                                    variant="outlined"
                                    sx={{ width: '40%' }}
                                    value={incumplimiento}
                                    onChange={(e) => setIncumplimiento(e.target.value)}
                                    error={error && !incumplimiento}
                                    helperText={error && !incumplimiento ? 'Campo requerido' : ''}
                                />
                            </Box>
                        </Container>
                        <Button
                            onClick={async (e) => {
                                let values = formik.values
                                // values.misionId = misionId
                                values.explicacionF = incumplimiento
                                values.explicacionT = cumplimiento
                                console.log('values ',values)

                                // console.log(mergedObj);
                                // console.log('ObjectFormated ', ObjectFormated);

                                const returnedTarget = Object.assign(values, detallesMisiones);
                                console.log(returnedTarget)
                                const { 0: firstPart, ...rest } = returnedTarget;
                                const mergedObj = { ...firstPart, ...rest };
                                const ObjectFormated = formatObjectToSend(initialValues, mergedObj);

                                console.log('hit this', ObjectFormated);
                                console.log('mergeObj', mergedObj)
                                console.log(cumplimiento, incumplimiento);
                                e.preventDefault()
                                if (!cumplimiento || !incumplimiento) {
                                    setError(true);
                                    return;
                                }
                        
                                // Reiniciar los estados de los TextField y el estado de error
                                setCumplimiento('');
                                setIncumplimiento('');
                                setError(false);
                                try {
                                    console.log(detallesMisiones)
                                    const response = await axios.post('http://127.0.0.1:8000/api/detalle-misiones-log', ObjectFormated);
                                    // showMessage(response.data.mensaje)
                                    console.log(response);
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
                    </form >

                </Container >
            </>
        );
    } else {
        // Renderiza algún tipo de marcador de posición o carga el indicador aquí
        return <div>Cargando...</div>;
    }




}