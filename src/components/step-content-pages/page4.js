import { useState } from 'react';
import { Button, Typography, TextField, Container, Box, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import { useFormik } from 'formik';
import axios from 'axios';
import SendIcon from '@mui/icons-material/Send';
import Router from 'next/router';
import Axios from '../../config/axios';
import Alerta from '../alert';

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

const submit = async (e) => {
    let values = formik.values
    // values.misionId = misionId
    values.explicacionF = incumplimiento
    values.explicacionT = cumplimiento

    const returnedTarget = Object.assign(values, detallesMisiones);
    const { 0: firstPart, ...rest } = returnedTarget;
    const mergedObj = { ...firstPart, ...rest };
    const ObjectFormated = formatObjectToSend(initialValues, mergedObj);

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
        ObjectFormated.misionId = misionCreated.misionId;
        const response = await Axios.post('detalle-misiones-log', ObjectFormated);
        showMessage(response.data.mensaje)
        if (response.data.mensaje) {

            Router.push('/misiones');
        }

    } catch (err) {
        console.error(err)
    }
};
const EtiquetaRow = ({ formik, item, index }) => {
    // Estado para controlar la visibilidad del campo Cantidad
    const [mostrarCantidad, setMostrarCantidad] = useState(true);

    // Manejador del cambio en el campo Lógica
    const handleLogicaChange = (event) => {
        const { name, value } = event.target;
        formik.handleChange(event);

        // Actualiza la visibilidad basado en el valor seleccionado
        if (value > 5) {
            setMostrarCantidad(false);
        } else {
            setMostrarCantidad(true);
        }
    };

    return (
        <>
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
                        onChange={handleLogicaChange} // Usa el manejador personalizado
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
                    </TextField>
                </TableCell>

                {mostrarCantidad && (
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
                )}

            </TableRow>
        </>
    );
};


export function Page4Content({ etiquetasLogica, detallesMisiones, showMessage, misionCreated }) {
    const [datos, setDatos] = useState(0)
    const [cumplimiento, setCumplimiento] = useState('');
    const [incumplimiento, setIncumplimiento] = useState('');
    const [error, setError] = useState(false);

    console.log(etiquetasLogica); 
    if (etiquetasLogica) {
        const initialValues = etiquetasLogica.reduce((acc, item, index) => {
            acc[`logica${index}`] = 1; // Valor inicial para lógica
            acc[`cantidad${index}`] = 0; // Valor inicial para cantidad
            return acc;
        }, {});
        const formik = useFormik({
            initialValues: initialValues,
            onSubmit: values => {
                // Código para manejar la presentación de formulario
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
                                    <TableRow sx={{ textTransform: 'capitalize' }} >
                                        <TableCell sx={{ color: 'white', backgroundColor: '#ffffff' }}> <Typography variant='body2' sx={{ textTransform: 'capitalize' }} >Etiquetas</Typography></TableCell>
                                        <TableCell sx={{ color: 'white', backgroundColor: '#ffffff' }}> <Typography variant='body2' sx={{ textTransform: 'capitalize' }} >Lógica</Typography></TableCell>
                                        <TableCell sx={{ color: 'white', backgroundColor: '#ffffff' }}> <Typography variant='body2' sx={{ textTransform: 'capitalize' }} >Cantidad</Typography></TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {/* aqui esta el error  */}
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
                            onClick={async (e)=>{ 
                                 let values = formik.values
                                // values.misionId = misionId
                                values.explicacionF = incumplimiento
                                values.explicacionT = cumplimiento
                            
                                const returnedTarget = Object.assign(values, detallesMisiones);
                                const { 0: firstPart, ...rest } = returnedTarget;
                                const mergedObj = { ...firstPart, ...rest };
                                const ObjectFormated = formatObjectToSend(initialValues, mergedObj);
                            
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
                                    ObjectFormated.misionId = misionCreated.misionId;
                                    const response = await Axios.post('detalle-misiones-log', ObjectFormated);
                                    showMessage(response.data.mensaje)
                                    if (response.data.mensaje) {
                            
                                        Router.push('/misiones');
                                    }
                            
                                } catch (err) {
                                    console.error(err)
                                }}}
                            variant='contained'
                            color='success'>
                            <SendIcon />
                            Terminar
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