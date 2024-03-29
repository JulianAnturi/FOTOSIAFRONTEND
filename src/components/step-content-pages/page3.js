import * as React from 'react';
import { Button, Typography, Container, Box, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { object } from 'prop-types';
import { API } from '../../config/links';

export function Page3Content({ setEtiquetas, showMessage, setEtiquetasLogica, setDetallesMisiones, etiquetasSeleccionadas, setEtiquetasSeleccionadas, setShowNextButton, setMisionCreated, setError, etiquetas, showNextButton, stepBack, misionCreated }) {

    const [fetched, setFetched] = useState(0)

    useEffect(()=>{
        const stepBackAPI = async()=>{
            const res = await axios.post(`${API}misiones/${stepBack}/${misionCreated.misionId}`);
        }
        if(stepBack > 1)
        stepBackAPI();
    },[]);

    useEffect(() => {
        if (misionCreated.modeloId > 0) {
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


    // trae las etiquetas disponibles del modelo selecionado
    const getEtiquetas = async (modelo) => {
        try {
            const etiquetasdata = await axios.get(`http://127.0.0.1:8000/api/etiquetas/modelo/${modelo}`);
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
                // Añadir los objetos filtrados al tercer objeto
                tercerObjeto[`etiquetas${idAFiltrar}`] = objetosFiltrados;
            }
            setEtiquetasLogica(tercerObjeto);

            return nuevasEtiquetasSeleccionadas
        });
    };

    ;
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
                        etiquetas.map((item) => (
                            <div key={item.id}>
                                <input
                                    type="checkbox"
                                    checked={etiquetasSeleccionadas.includes(item.id)}
                                    onChange={handleCheckboxChange}
                                    name={`etiqueta${item.id}`}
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
                </Box>
                {showNextButton && (
                    <Button onClick={() => setShowNextButton(false)}>mostrar enviar </Button>
                )}

                {!showNextButton && (

                    <Button onClick={async (e) => {
                        e.preventDefault()
                        try {
                            if (etiquetasSeleccionadas.length > 0) {
                                const url = `${API}`

                                const response = await axios.post(`${API}detalle-misiones`, misionCreated);
                                let misionIde = response.data.detallesmisiones;
                                showMessage(response.data.message)
                                let detalleMisionesDatos = {
                                    'misionId': misionIde[0].misionId,
                                }

                                misionIde.forEach((elemento, indice) => {
                                    detalleMisionesDatos["detalleMision" + indice] = elemento.id.toString();
                                });
                                // setDetallesMisiones(detalleMisionesDatos)
                                const res = await axios.get(`${API}mision-created/${misionCreated.misionId}`);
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
                        Enviar
                    </Button>
                )}

            </Container>
        </>
    )
}
