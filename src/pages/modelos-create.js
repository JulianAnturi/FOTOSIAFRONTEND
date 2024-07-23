import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import Alerta from '../components/alert';
import FileInput from '../components/forms/fileInput';
import {
  Box,
  Container,
  Button,
  Card,
  CardContent,
  TextField,
  Typography
} from '@mui/material';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';
import SaveIcon from '@mui/icons-material/Save';
import AlertDialog from '../components/Helpers/AlertDialog';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/router';
import Axios from '../config/axios';
import { DecryptData } from '../config/Crypt';


const Page = () => {

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState({});
  const [image, setImage] = useState(null);
  const [userId, setUserId] = useState(null);

  const Router = useRouter();

  useEffect(() => {
    let userId = JSON.parse(DecryptData(localStorage.getItem('user'))).id;
    setUserId(userId);
  }, []);
  const cancel = () => {
    Router
      .push('/modelos')
      .catch(console.error);
  };

  const submit = async () => {
    const formData = {
      'nombre': nombre,
      'descripcion': descripcion,
      'userId': userId,
      'image': image
    }

    const allFieldsFilled = Object.values(formData).every(value => value !== '' && value !== null && value !== undefined);

    if (!allFieldsFilled) {
        setError('Por favor rellena todos los campos para continuar.');
        return;
    }

    try {
      const response = await Axios.post(`modelos`, formData);

      if (response.status == 201) {
        setMessage(response.data.mensaje)
        cancel();
      } else {
        setError('Parece que algo ha salido mal')
      }
    } catch (error) {
      console.error(error)
      throw error
    }
  }
  const formik = useFormik({
    initialValues: {
      nombre: '',
      descripcion: '',
      image: ''
    },
    validationSchema: Yup.object({
      nombre: Yup
        .string()
        .max(255)
        .required('El campo nombre es requerido'),
      descripcion: Yup
        .string()
        .max(255)
        .required('El campo descripción es requerido'),

    }),
  });

  return (

    <>
      <Head>
        <title>
          Crear modelos
        </title>
      </Head>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8
        }}
      >
        <Container maxWidth={false}>
          <Typography
            sx={{ m: 1 }}
            variant="h4"
          >
            Crear Modelo
          </Typography>
          <Card>
            <CardContent>
              <form >
                <TextField
                  error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                  fullWidth
                  helperText={formik.touched.nombre && formik.errors.nombre}
                  label="Nombre de modelo"
                  margin="normal"
                  name="nombre"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setNombre(e.target.value)}
                  // value={formik.values.nombre}
                  // value="Francisco"
                  variant="outlined"
                  required
                />
                <TextField
                  error={Boolean(formik.touched.descripcion && formik.errors.descripcion)}
                  fullWidth
                  helperText={formik.touched.descripcion && formik.errors.descripcion}
                  label="Descripción"
                  margin="normal"
                  name="descripcion"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setDescripcion(e.target.value)}
                  // value={formik.values.descripcion}
                  // value="Francisco"
                  variant="outlined"
                  required
                />
                <FileInput setImage={setImage} />
                <AlertDialog title="Estás seguro que deseas crear modelo" handleAction={submit} actionButton="Crear modelo" color="primary" icon={<SaveIcon />} >
                  <Typography variant='text' padding={3} >Al crear el modelo serás redirigido a la tabla y podrás ver el modelo creado en el primer registro.</Typography>
                </AlertDialog>
                <Button
                  sx={{ marginLeft: '10px' }}
                  color="error"
                  variant="contained"
                  onClick={cancel}
                >
                  <DoDisturbOnIcon />
                  Cancelar
                </Button>
              </form>
              <br />
              <br />
              <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
            </CardContent>
          </Card>
        </Container>
      </Box>
    </>
  )
}

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;