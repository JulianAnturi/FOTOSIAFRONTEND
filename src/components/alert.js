import { Alert } from "@mui/material";
import { useEffect } from "react";

/**
 * para usar este componente se debe establecer dos useState en el contenedor padre llamados message y error
 * en el contenedor padre se establecen los mensajes de error y message, mientras que en este componente 
 * solo se encarga de borrar el mensaje para que se borre en una duración de 5 segundos 
 * @param {string} message es un mensaje de éxito
 * @param {method} setMessage se usa para borrar la alerta  
 * @param {string} error es un mensaje de error 
 * @param {method} setError se usa para borrar la alerta   
 * @returns 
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