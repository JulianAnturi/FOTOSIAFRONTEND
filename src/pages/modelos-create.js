import Head from 'next/head';
// import { CustomerListResults } from '../components/customer/customer-list-results';
import { MisionesListResults } from '../components/mision/mision-list-results';
import { MisionesListToolbar } from '../components/mision/mision-list-toolbar';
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
  InputAdornment,
  SvgIcon, Typography
} from '@mui/material';
import { fetchServer } from '../utils/FetchServer';
import CustomizedSteppers from '../components/step-content';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/router';

import { API } from '../config/links';

const Page = () => {

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState({});
  const [image, setImage] = useState(null);
  const [userId, setUserId] = useState(null);

  const Router = useRouter();

  const cancel = () => {
    Router
      .push('/modelos')
      .catch(console.error);
  };

  const submit = async (e) => {
    const formData = {
      'nombre': nombre,
      'descripcion': descripcion,
      'userId': userId
    }
    try {

      e.preventDefault();
      const response = await Axios.post(`modelos`, { nombre, descripcion,userId, image });

      if (response.status == 201) {
        setMessage(response.data.mensaje)
        cancel();
      } else {
        setError('Parece que algo ha salido mal' )
      }
    } catch (error) {
      console.log(error)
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
                <Box sx={{ display: 'flex', flexDirection: 'row', paddingTop: 2 }}>
                  <Button sx={{ marginRight: 1 }}
                    color="primary"
                    variant="contained"
                    onClick={submit}
                  >
                    Crear Modelo
                  </Button>
                  <Button
                    color="error"
                    variant="contained"
                    onClick={cancel}
                  >
                    Cancelar
                  </Button>
                </Box>
              </form>
              <br />
              <br />
              <Alerta message={message} setMessage={setMessage} error={error} setError={setError}  />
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
