import { Box, Card, Typography, Modal, TextField } from '@mui/material';
import Alerta from '../alert';
import { useState } from 'react';
import Axios from '../../config/axios';
const VeredictModal = ({ image,refresh, setRefresh }) => {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [explicacion, setExplicacion] = useState("");
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const [open, setOpen] = useState(false);

    const handleChange = (e) => {
        setExplicacion(e.target.value);
    };

    const updateVerdict = async () => {

        if (explicacion.length == 0) {
            return setError('Por favor ingresa una explicación');
        }
        const data = {
            id: image.id,
            explicacion: explicacion
        };
        if (image.procesado > 0) {

            const response = await Axios.patch('change-veredict', data)
            if (response.status == 200) {
                setMessage(response.data);
                setRefresh(refresh + 1);
            } else {
                setError('algo salió mal');
            }
        } else {
            setError('No se puede cambiar el veredicto por que esta imagen no esta procesada');
        }

    };
    return (
        <>
            <Box sx={{ marginBottom: 3, width: '100%', marginLeft: 2 }}>
                <Card sx={{ padding: 2, height: '17vh' }} data-tour-step-img-details="paso-5">
                    <Typography style={{ color: '#0033a1', marginBottom: 3 }}>
                        Información de veredicto
                    </Typography>

                    <Box sx={{ marginTop: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
                        <button onClick={handleOpen} className="btn btn-primary">
                            Cambiar veredicto
                        </button>

                        <span className='font-normal_2'>{image.explicacion === null ||
                            image.explicacion === '' ||
                            image.explicacion === ' ' ? "No tiene registo de explicación" : image.explicacion}
                        </span>
                    </Box>
                </Card>
            </Box>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <div className="estructura">
                    <div className="estructura-content">
                        <h4>¿Cambiar veredicto?</h4>
                        <p>¿Estás seguro de que quieres cambiar el veredicto de la imagen?</p>
                        <TextField
                            fullWidth
                            label="Ingresa una explicación"
                            margin="normal"
                            name="password"
                            onChange={handleChange}
                            type="text"
                            value={explicacion}
                            variant="outlined"
                        />
                        <div className="btn-veredict">
                            <button className="btn btn-primary" onClick={updateVerdict}>Sí</button>
                            <button className="btn btn-secondary" onClick={handleClose}>No</button>
                        </div>
                        <br />
                        <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
                    </div>
                </div>
            </Modal>
        </>
    )

}

export default VeredictModal;