import { Box, Button } from "@mui/material"
import Axios from "../../config/axios";
import Alerta from "../alert";
import { useEffect, useState } from "react";

import Typography from "@mui/material";
import ImportExportIcon from '@mui/icons-material/ImportExport';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import SendIcon from '@mui/icons-material/Send';
import AlertDialog from "../Helpers/AlertDialog";

const ImportAndExport = () => {

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);

    const handleCloseDialog = () => { setOpenDialog(false); };

    const submit = async (e) => {
        alert('s')
        // try {

        //     e.preventDefault();
        //     // const response = await Axios.post(`${endpoint}s`, data);

        // } catch (error) {
        //     throw error
        // }
    }

    return (
        <>
            <Box sx={{ display: 'flex', gap: '10px', flexDirection: 'row', flexWrap: 'wrap', paddingTop: 2, textTransform: 'capitalize' }}>
                <Button
                    color="info"
                    variant="contained"
                    onClick={() => setOpenDialog(true)}
                >
                    <ArrowDownwardIcon />
                    Descarga plantilla usuarios
                </Button>
                <Button
                    color="success"
                    variant="contained"
                >
                    <ImportExportIcon />
                    Importar usuarios
                </Button>
                         
            <AlertDialog handleAction={submit} title="Descargar plantilla de usuarios" color="success" actionButton="Continuar" icon={<SendIcon />}>
                {/* <Typography variant='subtitle2' sx={{ margin: '0 30px 20px 30px' }}>Nota: Al dar clic en el botón "Terminar", se activará tu misión y serás redireccionado a la tabla de misiones</Typography> */}
            </AlertDialog>
            </Box>
            <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
   
        </>
    )
}

export default ImportAndExport; 