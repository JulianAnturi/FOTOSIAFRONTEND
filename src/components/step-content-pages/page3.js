import * as React from 'react';
import { Button, Typography, Container, Box, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { object } from 'prop-types';

export function Page3Content({ setEtiquetas, showMessage, setEtiquetasLogica, setDetallesMisiones, etiquetasSeleccionadas, setEtiquetasSeleccionadas, setShowNextButton, setMisionCreated, setError, etiquetas, showNextButton, misionCreated }) {

    const [fetched, setFetched] = useState(0)


    useEffect(() => {
        console.log(misionCreated.modeloId)
        if(misionCreated.modeloId > 0){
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
            console.log(modelo)
                const etiquetasdata = await axios.get(`http://127.0.0.1:8000/api/etiquetas/modelo/${modelo}`);
                console.log(etiquetasdata)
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
                </Box>

                {!showNextButton && (

                    <Button onClick={async (e) => {
                        e.preventDefault()
                        try {
                            if (etiquetasSeleccionadas.length > 0) {
                                console.log(misionCreated);
                                const response = await axios.post('http://127.0.0.1:8000/api/detalle-misiones', misionCreated);
                                let misionIde = response.data.detallesmisiones;
                                console.log(response)
                                showMessage(response.data.message)
                                let detalleMisionesDatos = {
                                    'misionId': misionIde[0].misionId,
                                }

                                misionIde.forEach((elemento, indice) => {
                                    detalleMisionesDatos["detalleMision" + indice] = elemento.id.toString();
                                });
                                console.log('misionIde', misionIde);
                                console.log('detalleMisionesDatos', detalleMisionesDatos);
                                // setDetallesMisiones(detalleMisionesDatos)
                                console.log('detalleMisiones ', detalleMisionesDatos);
                                const res = await axios.get(`http://127.0.0.1:8000/api/mision-created/${misionCreated.misionId}`);

                                setEtiquetasLogica(res.data[2])
                                setDetallesMisiones(res.data[1])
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
