import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import {
  Box,
  Container,
  Button,
  Card,
  CardContent,
  TextField,
  Typography
} from '@mui/material';

import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import CreateAndCancel from '../components/forms/CreateAndCancel';

const Page = () => {
  const [nombre, setNombre] = React.useState('');
  const [Nit, setNit] = React.useState('');
  const [web, setWeb] = React.useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState({});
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
  useEffect(() => {
    setData(formik.values);
  }, [formik])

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
                <CreateAndCancel model="empresa" data={formik.values} />
              </form>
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
