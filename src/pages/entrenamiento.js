import Head from 'next/head';
import { Box,  Typography, TextField} from '@mui/material';
import { DashboardLayout } from '../components/dashboard-layout';
import {useEffect,Fragment,useState, forwardRef} from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import Axios from '../config/axios';
import { API } from '../config/links';
import Alerta from '../components/alert';

const titulo = 'Entrenamiento';

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});


const Page = () => {
  const [open, setOpen] = useState(false);
  const [empresas,setEmpresas ] = useState([]);
  const [empresa, setEmpresa] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const handleClickOpen = () => {
    setOpen(true);
  };
  useEffect(() => {

    const fetchEmpresas = async () => {
      const response = await Axios.get('entrenamiento');
      setEmpresas(response.data);

    }
    fetchEmpresas();

  }, []);

  const downloadImages = async () => {
    try {

      window.open(`${API}entrenamiento-descargar?enterprise=${empresa}`, '_blank');
      // const response = await Axios.get(`entrenamiento-descargar?enterprise=${empresa}`);
      // console.log(response);
      // if (response.status == 200) {
      //   setMessage('Espera, las imagenes se estan descargando')
      //   setMessage(response.data.mensaje)
      // } else if (response.status ==400){
      //   setError(response.data.mensaje)
      // }
    } catch (e) {
      if (e.response.status == 400) {
        setError(e.response.data.mensaje)
      }
      if (e.response.status == 500) {
        setError('Algo salio mal, contacta a soporte')
      }
      setError(e.message);
      setError('Hubo un error al descargar las imagenes');
    }
  }

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Head>
        <title>
          {titulo}
        </title>
      </Head>
      {/* <Tour steps={steps} /> */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8
        }}
      >

        <Typography
          sx={{ m: 1 }}
          variant="h4"
        >
          {titulo}
        </Typography>
        <Box
          sx={{ marginX: "auto", width: "10%", backgroundColor: "#FFF" }}
        >
          <Fragment >
            <Button sx={{ margin: 'auto' }} variant="outlined" onClick={handleClickOpen}>
              Descargar Imágenes
            </Button>

            <Dialog
              open={open}
              TransitionComponent={Transition}
              keepMounted
              onClose={handleClose}
              aria-describedby="alert-dialog-slide-description"
            >
              <DialogTitle

                sx={{ width: 500 }}
              >{"Selecciona una empresa"}</DialogTitle>
              <DialogContent
                sx={{ width: 500 }}

              >
                <DialogContentText id="alert-dialog-slide-description">
                  {empresas && empresas.length > 0 && (
                    <TextField
                      sx={{ marginTop: 3, }}
                      fullWidth
                      label="Modelo"
                      name="modeloId"
                      onChange={(e) => setEmpresa(e.target.value)}
                      required
                      select
                      SelectProps={{ native: true }}
                      variant="outlined"
                    >
                      <option></option>
                      {empresas.map((option) => (
                        <option
                          key={option.empresaIdCeluweb}
                          value={option.empresaIdCeluweb}
                        >
                          {option.nombre}
                        </option>
                      ))}
                    </TextField>

                  )}
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
                <Button onClick={handleClose}> Cancelar</Button>
                <Button onClick={downloadImages}>Descargar</Button>
              </DialogActions>
            </Dialog>
          </Fragment>


        </Box>
      </Box>
    </>
  )
};

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
