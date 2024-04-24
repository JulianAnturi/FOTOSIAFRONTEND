import { Alert } from "@mui/material";
import { useEffect } from "react";

/**
* Abre este enlace presionando ctrl+click sobre la palabra Alerta 
* setea message y error:
*  const [message, setMessage] = useState('');
*  const [error, setError] = useState(''); 
* copia y pega este codigo en donde necesites la alerta:
* <Alerta message={message} setMessage={setMessage} error={error} setError={setError}  />
 * 
 * @param {string} message es un mensaje de éxito
 * @param {method} setMessage se usa para borrar la alerta  
 * @param {string} error es un mensaje de error 
 * @param {method} setError se usa para borrar la alerta      
 */
const Alerta = ({ message, setMessage, error, setError }) => {

    useEffect(() => {

        const timer = (method) => {
            const timeoutId = setTimeout(() => {
                method(); // Invocar la función pasada como argumento
            }, 5000);
            return timeoutId; // Devolver el identificador del temporizador
        };
        const messageTimerId = message ? timer(() => setMessage("")) : null;
        const errorTimerId = error ? timer(() => setError("")) : null;
        if (!message) clearTimeout(messageTimerId);
        if (!error) clearTimeout(errorTimerId);

    }, [message, setMessage, error, setError]);

    return (

        <>
            {message && (
                <Alert severity="success">{message}</Alert>
            )}
            {error && (
                <Alert severity="error">{error}</Alert>
            )}
        </>
    );
}

export default Alerta;