import * as React from 'react';
import { Button, Typography, Container, Box, Table, TableBody, TextField, TableCell, TableHead, TableRow, Grid } from '@mui/material';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { API } from '../../config/links';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
// import { Filtro } from '../Filtro';
import Axios from '../../config/axios';
import EtiquetasCard from './etiquetasCard';
export function Page32Content({ setEtiquetas, showMessage, setEtiquetasLogica, setDetallesMisiones, etiquetasSeleccionadas, setEtiquetasSeleccionadas, setShowNextButton, setMisionCreated, setError, etiquetas, showNextButton, stepBack, misionCreated }) {

    const [fetched, setFetched] = useState(0)
    const [url, setUrl] = useState('');
    const [filtro, setFiltro] = useState('');


    useEffect(() => {
        const stepBackAPI = async () => {
            const res = await Axios.post(`misiones/${stepBack}/${misionCreated.misionId}`);
        }
        if (stepBack > 1)
            stepBackAPI();
    }, []);

    useEffect(() => {
        if (misionCreated.modeloId > 0) {
            setUrl(`${API}etiquetas/modelo/${misionCreated.modeloId}`);
            getEtiquetas(misionCreated.modeloId)
        }

    }, [misionCreated]);

    useEffect(() => {
        setMisionCreated(prevState => {
            // Crea una copia del estado anterior, pero excluye las entradas 'etiquetasX'
            const newState = { ...prevState };
            Object.keys(newState).forEach(key => {
                if (key.startsWith('etiquetas')) {
                    delete newState[key];
                }
            });
            // Agrega solo las 'etiquetas' actualmente seleccionadas al nuevo estado
            const etiquetasUpdate = etiquetasSeleccionadas.reduce((acc, etiquetaId, index) => {
                acc[`etiquetas${index + 1}`] = etiquetaId;
                return acc;
            }, {});

            // Combina el estado limpio con las actualizaciones de 'etiquetas'
            return { ...newState, ...etiquetasUpdate };
        });
    }, [etiquetasSeleccionadas]);


    const handleCardClick = (productId) => {
        setSelectedProductId(productId);

        setFormMision(prevState => ({ ...prevState, modeloId: productId }));
        form.modeloId = productId;
    };


    const handleFiltroChange = (event) => {
        setFiltro(event.target.value);
    };

    const etiquetasFiltradas = etiquetas.filter((etiqueta) =>
        etiqueta.nombre.toLowerCase().includes(filtro.toLowerCase())
    );




    // trae las etiquetas disponibles del modelo selecionado
    const getEtiquetas = async (modelo) => {
        try {
            const etiquetasdata = await axios.get(`${API}etiquetas/modelo/${modelo}`);
            setEtiquetas(etiquetasdata.data);
        } catch (err) {
            console.error('error al obtener los datos', err);
        }
    }
    //aqui se verifica que si el  array de etiquetas esta vacio haga una solicitud tipo get y lo agregue a las etiquetas 

    const handleCheckboxChange = (event) => {
        const { name, checked } = event.target;
        const etiquetaId = parseInt(name.substr(8));

        // Actualizar etiquetasSeleccionadas y luego ejecutar la lógica
        setEtiquetasSeleccionadas((prevEtiquetasSeleccionadas) => {
            // este if else statement lo que hace es que si un checkbox se selecciona entonces se agrega al array y si se deselecciona, se elimina del array 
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
                // Agregar los objetos filtrados al tercer objeto
                tercerObjeto[`etiquetas${idAFiltrar}`] = objetosFiltrados;
            }
            setEtiquetasLogica(tercerObjeto);

            return nuevasEtiquetasSeleccionadas
        });
    };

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
                    <TextField
                        label="Buscar etiqueta"
                        variant="outlined"
                        fullWidth
                        value={filtro}
                        onChange={handleFiltroChange}
                        sx={{ mb: 2 }} // Añade un margen abajo para separarlo de la lista de etiquetas
                    />
                    {/* {url &&
                        <Filtro url={"etiquetas/modelo/" + misionCreated.modeloId} data="nombre" fetche={fetched} SetFetche={setFetched} label="Selecciona una Etiqueta" />
                    } */}
                    {etiquetasFiltradas && etiquetasFiltradas.length > 0 && (
                        <Grid container spacing={2}>
                            {etiquetasFiltradas.map((item) => (

                                <Grid item xs={12} sm={6} md={4} key={item.id}>
                                    <EtiquetasCard
                                        onClick={() => handleCardClick(product.id)}
                                        sx={{
                                            minWidth: 340,
                                            cursor: 'pointer',
                                            border: etiquetasSeleccionadas.id === item.id ? '2px solid #460BAD' : 'none',
                                        }}
                                        handleCheckboxChange={handleCheckboxChange}
                                        etiquetasSeleccionadas={etiquetasSeleccionadas}
                                        etiquetas={etiquetas}
                                        item={item}
                                        setEtiquetasSeleccionadas={setEtiquetasSeleccionadas}
                                    />

                                </Grid>
                            ))}
                        </Grid>
                    )}

                </Box>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        pt: 3
                    }}

                >
                </Box>


                {!showNextButton && (

                    <Button onClick={async (e) => {
                        e.preventDefault()
                        try {
                            if (etiquetasSeleccionadas.length > 0) {

                                const response = await axios.post(`${API}detalle-misiones`, misionCreated);
                                let misionIde = response.data.detallesmisiones;
                                showMessage(response.data.message)
                                let detalleMisionesDatos = {
                                    'misionId': misionIde[0].misionId,
                                }

                                misionIde.forEach((elemento, indice) => {
                                    detalleMisionesDatos["detalleMision" + indice] = elemento.id;
                                });
                                // setDetallesMisiones(detalleMisionesDatos)
                                const res = await axios.get(`${API}mision-created/${misionCreated.misionId}`);
                                console.log(res);
                                setEtiquetasLogica(res.data[2]);
                                setShowNextButton(true);
                                setDetallesMisiones(res.data[1]);
                            } else {
                                setError('por favor seleccione al menos una etiqueta');
                                setTimeout(() => { setError('') }, 5000);
                            }

                        } catch (err) {
                            console.error(err)
                        }

                    }}
                        variant='contained'
                        color='success'>
                        Guardar Etiquetas
                    </Button>
                )}

            </Container>
        </>
    )
}
