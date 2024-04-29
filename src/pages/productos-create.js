import Head from 'next/head';
// import { CustomerListResults } from '../components/customer/customer-list-results';
import Alerta from '../components/alert';
import { DashboardLayout } from '../components/dashboard-layout';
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
import { API } from '../config/links';
import CustomizedSteppers from '../components/step-content';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Axios from '../config/axios';
import { useRouter } from 'next/router';

const Page = () => {

  const [nombre, setNombre] = React.useState('');
  const [error, setError] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [cod_producto, setCod_producto] = React.useState('');
  const Router = useRouter();

  const cancel = () => {
    Router
      .push('/productos')
      .catch(console.error);
  };

  const submit = async (e) => {
    try {
      e.preventDefault();
      const response = await Axios.post('productos', { nombre, cod_producto });
      console.log(response);
      setMessage(response.data.mensaje);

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
      cod_producto: '',
    },
    validationSchema: Yup.object({
      nombre: Yup
        .string()
        .max(255)
        .required('El campo nombre es requerido'),
      cod_producto: Yup
        .string()
        .max(255)
        .required('El campo Código de producto es requerido'),


    }),
  });


  // let  handleFormChange=(newValues)=>{

  // }


  const config = [
    {
      type: 'string',
      name: 'nombre',
      label: 'Nombre',
      required: true,
      max: 255
    },
    {
      type: 'string',
      name: 'Nit',
      label: 'Nit',
      required: true,
      max: 255
    },
    {
      type: 'string',
      name: 'web',
      label: 'Web',
      required: true,
      max: 255
    }
  ]

  return (

    <>
      <Head>
        <title>
          Crear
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
            Crear Producto
          </Typography>
          <Card>
            <CardContent>
              <form >

                <TextField
                  error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                  fullWidth
                  helperText={formik.touched.nombre && formik.errors.nombre}
                  label="Nombre de producto"
                  margin="normal"
                  name="nombre"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setNombre(e.target.value)}
                  // value={formik.values.nombre}
                  // value="Francisco"
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.cod_producto && formik.errors.cod_producto)}
                  fullWidth
                  helperText={formik.touched.cod_producto && formik.errors.cod_producto}
                  label="cod_producto"
                  margin="normal"
                  name="cod_producto"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setCod_producto(e.target.value)}
                  // value={formik.values.cod_producto}
                  // value="Francisco"
                  variant="outlined"
                />

                <Button
                  color="primary"
                  variant="contained"
                  onClick={submit}
                >
                  Crear Producto
                </Button>
              </form>
              <div>
                <Alerta setError={setError} message={message} setMessage={setMessage} error={error} />
              </div>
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
