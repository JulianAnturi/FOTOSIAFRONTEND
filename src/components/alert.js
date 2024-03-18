import { Alert } from "@mui/material";
import {useEffect} from "react";

const Alerta = ({message , setMessage , error, setError}) => {
    
    useEffect(()=>{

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