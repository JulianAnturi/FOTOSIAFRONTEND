import { Box, Button } from "@mui/material"
import Axios from "../../config/axios";
import Alerta from "../alert";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import AlertDialog from "../Helpers/AlertDialog";
import SaveIcon from '@mui/icons-material/Save';
import Typography from "@mui/material";
import DoDisturbOnIcon from "@mui/icons-material/DoDisturbOn";
/**
 * 
 * @param model este parámetro es el texto que se muestra en el botón y tambien el endpoint donde se envia. 
 * @param data este parámetro es el objeto que se envia al servidor con los datos. 
 * 
 * Modo de uso: 
 * 1: Crear un objeto formik ejemplo: 
 *   const formik = useFormik({
 *   initialValues: {
 *     campo1: '',
 *     campo2: '',
 *     campo3: '',
 *   },
 *   
 *   
 *   validationSchema: Yup.object({
 *     campo1: Yup
 *       .string()
 *       .max(255)
 *       .required('El campo campo1 es requerido'),
 *     campo2: Yup
 *       .string()
 *       .max(255)
 *       .required('El campo campo2 es requerido'),
 *
 *     campo3: Yup
 *       .string()
 *       .max(255)
 *       .required('El campo campo3 es requerido'),
 *
 *   }),
 * });
 * copie y pegue las siguientes lineas en el componente padre:
 * const [data,setData] = useState({});
 * 
 *   useEffect(()=>{
 *  setData(formik.values);
 * },[formik])
 * 
 * No olvide importar formik, useEffect y useState
 **/
const CreateAndCancel = ({ model, data, endpoint = null }) => {
    endpoint == null ? endpoint = model : endpoint = endpoint;
    const Router = useRouter();
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const submit = async (e) => {
        try {
            e.preventDefault();
            const response = await Axios.post(`${endpoint}s`, data);

            if (response.status == 201 || response.status == 200) {
                setMessage(response.data.mensaje)
                cancel();
            } else {
                setError('Parece que algo ha salido mal')
            }
        } catch (error) {
            throw error
        }

    }
    const cancel = () => {
        Router
            .push(`/${model}s`)
            .catch(console.error);
    };
    return (
        <>
            <Box sx={{ display: 'flex', flexDirection: 'row', paddingTop: 2,gap: '3', textTransform: 'capitalize' }}>
{/*                 <Button sx={{ marginRight: 1 }}
                    color="primary"
                    variant="contained"
                    onClick={submit}
                >
                    Crear {model}
                </Button> */}
                <AlertDialog handleAction={submit} sx={{ marginRight: '30px' }} title={`Crear`} color="primary" actionButton="Crear" icon={<SaveIcon />} >
                <Typography variant='subtitle2' sx={{ margin: '0 30px 20px 30px' }}>Estás seguro que quieres crear  </Typography>
            </AlertDialog>
                <Button
                sx={{marginLeft: '10px`'}}
                    color="error"
                    variant="contained"
                    onClick={cancel}
                >
                    <DoDisturbOnIcon/>
                    Cancelar
                </Button>
            </Box>
            <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

        </>
    )
}

export default CreateAndCancel;