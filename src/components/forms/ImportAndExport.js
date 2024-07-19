import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import FilePresentIcon from '@mui/icons-material/FilePresent';
import { Typography, Box, Button, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';

import Router from 'next/router';
import { useEffect, useState } from "react";
import Axios from "../../config/axios";
import { DecryptUser } from "../../config/Crypt";
import Alerta from "../alert";
import AlertDialog from "../Helpers/AlertDialog";


const ImportAndExport = ({ urlFile, model, endpoint }) => {

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [user, setUser] = useState('');
    const [document, setDocument] = useState({});
    const [showAlert, setShowAlert] = useState(true);
    const [importErrors, setimportErrors] = useState([]);

    useEffect(() => {
        setUser(DecryptUser());
    }, []);


    console.log(model);

    const handleFileChange = async (event) => {
        let empresaId = user.empresaId;
        //  setUser( user.empresaId );

        let file = (event.target.files[0]);
        // console.log(event.target.files[0]);
        let ext = event.target.files[0].name.split('.').pop();
        // ext = ext.substring(ext.lastIndexOf('.') + 1);
        if (ext != 'xlsx') {
            setError('Por favor, descargue y diligencie la plantilla de excel');
            file = null;
            return;
        }
        setDocument(file);
        console.log('doucument, set state: ' + document);
        // const response = await Axios.post('import-users', formData);
        // console.log(response);

    };
    console.log(importErrors);

    const download = () => {
        Router.push('/' + urlFile);
    }
    // console.log(   document.hasOwnProperty('name')  );


    // console.log(  document.name.length );
    const submit = async () => {
        console.log(document?.name);
        let formData = new FormData;
        if (document?.name) {
            formData.append('file', document);
            formData.append('empresaId', user.empresaId);
            try {
                const response = await Axios.post(endpoint, formData);
                let errors = response.data.errors;
                console.log(errors.length);
                // console.log( errors.isArray( response.data.errors ));
                if (errors.length > 0) {
                    setimportErrors(errors);
                    setShowAlert(true);
                } else {
                    setimportErrors([]);
                    setMessage(response.data.message);
                }
            } catch (error) {
                console.log('error:', error);
                setError('Ocurrió un error al importar los datos');
                setimportErrors([]);
            }

        } else {
            setError('Por favor seleccione un archivo primero');
            return;
        }

    }


    return (
        <>
            <Box sx={{ display: 'flex', gap: '10px', flexDirection: 'row', flexWrap: 'wrap', paddingTop: 2, textTransform: 'capitalize' }}>



                <Button variant='contained' color='primary' onClick={download}>
                    <ArrowDownwardIcon /> Descargar plantilla
                </Button>
                <AlertDialog handleAction={submit} title={`Exportar usuarios  ${model}`} color="info" actionButton="Exportar" icon={<CloudUploadIcon />}>
                    <Box sx={{ padding: "10px" }}>

                        <p> Aqui puedes exportar los usuarios a partir del archivo de excel. </p>
                        <p> Si no teienes la plantilla la puedes descargar </p>
                        <br />
                        <Button
                            variant="contained"
                            component="label"
                            startIcon={<FilePresentIcon />}
                            onChange={handleFileChange}
                            color="info"
                        >
                            Seleccionar archivo
                            <input
                                type="file"
                                hidden
                                accept=".xlsx, .xls"
                                onChange={handleFileChange}
                            />
                        </Button>
                    </Box>
                </AlertDialog>
            </Box>
            {/* {importErrors.length > 0 &&  ( */}
            {importErrors.length > 0 && showAlert && (
                <Box sx={{ position: 'relative', margin: '20px 0', bgcolor: "#FFAAAA", borderRadius: '5px', padding: '10px' }}>
                    <IconButton
                        onClick={() => {
                            setShowAlert(false);
                            setimportErrors({});
                        }}
                        sx={{ position: 'absolute', top: '10px', right: '10px', color: 'white' }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <Typography variant="h6" color={'white'} sx={{ marginBottom: '10px', color: "white" }}>
                        Se han encontrado errores en la importación:
                    </Typography>
                    <ul>
                        {importErrors.map((error, index) => (
                            <p key={index}>{' ' + error.message}</p>
                        ))}
                    </ul>
                </Box>
            )}

            {/* )} */}

            <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

        </>
    )
}

export default ImportAndExport; 