import { useEffect, useState } from 'react';
import { Button, Typography, TextField, Container, Box, Table, TableBody, TableCell, TableHead, TableRow, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useFormik } from 'formik';
import axios from 'axios';
import SendIcon from '@mui/icons-material/Send';
import Router from 'next/router';
import Axios from '../../config/axios';
import Alerta from '../alert';
import AlertDialog from '../Helpers/AlertDialog';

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
                {/* {index > 1} */}
                <TableCell>{item.nombre}</TableCell>
                <TableCell>
                    <FormControl fullWidth variant="outlined" required>
                        <InputLabel>Lógica</InputLabel>
                        <Select
                            name={`logica${index}`}
                            value={formik.values[`logica${index}`] || ""}
                            onChange={(e) => {
                                formik.handleChange(e);
                                handleLogicaChange(e);
                            }}
                            label="Lógica"
                        >
                            <MenuItem value="">
                                <em>Seleccione una</em>
                            </MenuItem>
                            <MenuItem value="1">Mayor</MenuItem>
                            <MenuItem value="2">Menor</MenuItem>
                            <MenuItem value="3">Igual</MenuItem>
                            <MenuItem value="4">Mayor o Igual</MenuItem>
                            <MenuItem value="5">Menor o Igual</MenuItem>
                            <MenuItem value="6">Verdadero</MenuItem>
                            <MenuItem value="7">Falso</MenuItem>
                            <MenuItem value="8">Esquemas</MenuItem>
                        </Select>
                    </FormControl>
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
    const [misionData, setMisionData] = useState('');

    if (etiquetasLogica) {
        const initialValues = etiquetasLogica.reduce((acc, item, index) => {
            acc[`logica${index}`] = 1; // Valor inicial para lógica
            acc[`cantidad${index}`] = 0; // Valor inicial para cantidad
            return acc;
        }, {});
        const getOperatorFromValue = (value) => {
            switch (value) {
                case '1':
                    return 'Mayor';
                case '2':
                    return 'Menor';
                case '3':
                    return 'Igual';
                case '4':
                    return 'Mayor o Igual';
                case '5':
                    return 'Menor o Igual';
                case '6':
                    return 'verdadero';
                case '7':
                    return 'falso';
                case '8':
                    return 'esquemas';
                default:
                    return 'Mayor';
            }
        };
        const formik = useFormik({
            initialValues: initialValues,
            onSubmit: values => {
            },
        });
        const combinedData = misionData.detalles?.map((detalle, index) => {
            const logicaValue = formik.values[`logica${index}`];
            const logica = getOperatorFromValue(logicaValue) || detalle.logica;

            return {
                ...detalle,
                cantidad: formik.values[`cantidad${index}`] || detalle.cantidad,
                logica: logica,
            };
        });

        const handleAction = async () => {
            let values = formik.values
            values.explicacionF = incumplimiento
            values.explicacionT = cumplimiento

            const returnedTarget = Object.assign(values, detallesMisiones);
            const { 0: firstPart, ...rest } = returnedTarget;
            const mergedObj = { ...firstPart, ...rest };
            const ObjectFormated = formatObjectToSend(initialValues, mergedObj);
            console.log(ObjectFormated);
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

        useEffect(() => {
            const getTableDataMision = async () => {
                try {
                    const tableData = await Axios.get(`mision-resumen/${misionCreated.misionId}`);
                    if (tableData.status === 200) {
                        setMisionData(tableData.data);
                    } else {
                        console.error('Error al obtener los datos de la misión:', tableData.status);
                    }
                } catch (error) {
                    console.error('Error en la solicitud de la misión:', error);
                }
            };

            if (misionCreated && misionCreated.misionId) {
                getTableDataMision();
            } else {
                console.warn('misionCreated o misionId no están definidos');
            }
        }, [misionCreated]);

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
                                    id="cumple"
                                    label="Cumplimiento"
                                    variant="outlined"
                                    sx={{ width: '40%' }}
                                    value={cumplimiento}
                                    onChange={(e) => setCumplimiento(e.target.value)}
                                    error={error && !cumplimiento}
                                    helperText={error && !cumplimiento ? 'Campo requerido' : ''}
                                />
                                <TextField
                                    id="noCumple"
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
                        <AlertDialog handleAction={handleAction} title="Finalizar misión" color="success" actionButton="Terminar" icon={<SendIcon />} >
                            <Typography variant='subtitle2' sx={{ fontSize: 20, fontWeight: 'bold', margin: '0 30px 20px 30px' }}>Resumen de tu misión</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Misión:</strong> {misionData.mision}</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Descripción:</strong> {misionData.descripcion}</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Días:</strong> {misionData.dias ? misionData.dias : 'No se tiene registro'}</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Fecha Inicial:</strong> {misionData.fechaInicial}</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Fecha Final:</strong> {misionData.fechaFinal}</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Semanas:</strong> {misionData.semanas}</Typography>
                            <Typography variant='body1' sx={{ margin: '0 30px 10px 30px' }}><strong>Modelo:</strong> {misionData.modelo}</Typography>
                            <Typography variant='subtitle2' sx={{ fontSize: 20, fontWeight: 'bold', margin: '0 30px 20px 30px' }}>Etiquetas seleccionadas</Typography>
                            {combinedData?.map((detalle, index) => (
                                <Typography key={index} variant='body1' sx={{ margin: '0 30px 20px 30px' }}>
                                    <strong>Etiqueta:</strong> {detalle.etiquetas} <br />
                                    <strong>Lógica:</strong> {detalle.logica ? detalle.logica : 'No se tiene registro'} <br />
                                    <strong>Cantidad:</strong> {detalle.cantidad ? detalle.cantidad : 'No se tiene registro'}
                                </Typography>
                            ))}
                            <Typography variant='subtitle2' sx={{ margin: '0 30px 20px 30px' }}>Nota: Al dar clic en el botón "Terminar", se activará tu misión y serás redireccionado a la tabla de misiones</Typography>
                        </AlertDialog>
                    </form >
                </Container >
            </>
        );
    } else {
        // Renderiza algún tipo de marcador de posición o carga el indicador aquí
        return <div>Cargando...</div>;
    }
}