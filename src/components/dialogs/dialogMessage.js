import react from "react";
import { Modal } from "@mui/material";
// import PropTypes from 'prop-types';
/**
* Abre este enlace presionando ctrl+click sobre la palabra Alerta 
* setea message y error:
*  const [message, setMessage] = useState('');
*  const [error, setError] = useState(''); 
* copia y pega este codigo en donde necesites la alerta:
* <Alerta message={message} setMessage={setMessage} error={error} setError={setError}  />
 * 
 * @param {method} openDialog es un mensaje de éxito
 * @param {method} handleCloseDialog se usa para borrar la alerta  
 * @param {method} children es un mensaje de error 
 */
const ModalMessage = ({ openDialog, handleCloseDialog, children }) => {

    
    return (
        <>
            <Modal
                open={openDialog}
                onClose={handleCloseDialog}
                sx={{ overflow: 'visible' }}
                aria-labelledby="modal-modal-title"
                BackdropProps={{
                    style: {
                        position: 'absolute',
                        backgroundColor: 'rgb(66 66 66 / 50%)',
                        backdropFilter: 'blur(3px)'
                    }
                }}
                aria-describedby="modal-modal-description"
            >
                {children}
            </Modal>
        </>
    )
}

export default ModalMessage; 