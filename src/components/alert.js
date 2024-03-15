import { Alert } from "@mui/material";
import {useEffect} from "react";

const Alerta = ({message , setMessage , error, setError}) => {
    
    useEffect(()=>{
        if (message) {const timer = setTimeout((data)=>{setMessage(''),5000;  return clearTimeout(timer) })}
        if (error) {const timer =  setTimeout((data)=>{setError(''),5000; return clearTimeout(timer)})}
    },[])
    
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