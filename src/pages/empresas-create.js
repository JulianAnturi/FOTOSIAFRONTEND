import Head from 'next/head';
// import { CustomerListResults } from '../components/customer/customer-list-results';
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
import { fetchServer } from '../utils/FetchServer';
import CustomizedSteppers from '../components/step-content';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { display } from '@mui/system';
import { useRouter } from 'next/router';
import Axios from '../config/axios';
import Alerta from '../components/alert';

const Page = () => {

  const [nombre, setNombre] = React.useState('');
  const [Nit, setNit] = React.useState('');
  const [web, setWeb] = React.useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const Router = useRouter();

  const cancel = () => {
    Router
      .push('/empresas')
      .catch(console.error);
  };
  const submit = async (e) => {
    try {

      e.preventDefault();
      const response = await Axios.post(`${API}empresas`, { nombre, Nit, web, estadoId: 1 });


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
      Nit: '',
      web: '',
      policy: false
    },
    validationSchema: Yup.object({
      nombre: Yup
        .string()
        .max(255)
        .required('El campo nombre es requerido'),
      Nit: Yup
        .string()
        .max(255)
        .required('El campo Nit es requerido'),

      web: Yup
        .string()
        .max(255)
        .required('El campo web es requerido'),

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
          Crear empresas 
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
            Crear Empresa
          </Typography>
          <Card>
            <CardContent>
              <form >

                <TextField
                  error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                  fullWidth
                  helperText={formik.touched.nombre && formik.errors.nombre}
                  label="Nombre de empresa"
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
                  error={Boolean(formik.touched.Nit && formik.errors.Nit)}
                  fullWidth
                  helperText={formik.touched.Nit && formik.errors.Nit}
                  label="Nit"
                  margin="normal"
                  name="Nit"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setNit(e.target.value)}
                  // value={formik.values.Nit}
                  // value="Francisco"
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.web && formik.errors.web)}
                  fullWidth
                  helperText={formik.touched.web && formik.errors.web}
                  label="Página web"
                  margin="normal"
                  name="web"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setWeb(e.target.value)}
                  // value={formik.values.web}
                  // value="Francisco"
                  variant="outlined"
                />
                <Box sx={{ display: 'flex', flexDirection: 'row', paddingTop: 2 }}>
                  <Button sx={{ marginRight: 1 }}
                    color="primary"
                    variant="contained"
                    onClick={submit}
                  >
                    Crear Empresa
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
