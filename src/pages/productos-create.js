import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import CreateAndCancel from '../components/forms/CreateAndCancel';

const Page = () => {
  const [nombre, setNombre] = useState('');
  const [cod_producto, setCod_producto] = useState('');
  const [data, setData] = useState({});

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
  useEffect(() => {
    setData(formik.values);
  }, [formik])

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
            Crear producto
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
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.cod_producto && formik.errors.cod_producto)}
                  fullWidth
                  helperText={formik.touched.cod_producto && formik.errors.cod_producto}
                  label="Código de producto"
                  margin="normal"
                  name="cod_producto"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setCod_producto(e.target.value)}
                  variant="outlined"
                />
                <CreateAndCancel model="producto" data={data} />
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
