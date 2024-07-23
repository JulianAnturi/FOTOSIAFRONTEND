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
import { useRouter } from 'next/router';
import Axios from '../config/axios';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import SaveIcon from '@mui/icons-material/Save';
import CreateAndCancel from '../components/forms/CreateAndCancel';
import AlertDialog from '../components/Helpers/AlertDialog';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';
import Alerta from '../components/alert';

const Page = () => {
  const [nombre, setNombre] = React.useState('');
  const [Nit, setNit] = React.useState('');
  const [web, setWeb] = React.useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState({});
  const Router = useRouter();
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
        .required('El campo NIT es requerido'),

      web: Yup
        .string()
        .max(255)
        .required('El campo web es requerido'),

    }),
  });

  const submit = async () => {

    const allFieldsFilled = Object.values(data).every(value => value !== '' && value !== null && value !== undefined);

    if (!allFieldsFilled) {
        setError('Por favor rellena todos los campos para continuar.');
        return;
    }

    try {
      const response = await Axios.post('empresas', data);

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
      .push('/empresas')
      .catch(console.error);
  };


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
            Crear empresa
          </Typography>
          <Card>
            <CardContent>
              <form style={{paddingBottom: 10}}>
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
                  label="NIT"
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

                {/* <CreateAndCancel model="empresa" data={formik.values} />
                 */}
              
                <AlertDialog title="Estás seguro que deseas crear empresa" handleAction={submit} actionButton="Crear empresa" color="primary" icon={<SaveIcon />} >
                  <Typography variant='text' padding={3} >Al crear la empresa serás redirigido a la tabla y podrás ver la empresa creada en el primer registro.</Typography>
                </AlertDialog>
                <Button
                sx={{marginLeft: '10px'}}
                    color="error"
                    variant="contained"
                    onClick={cancel}
                >
                    <DoDisturbOnIcon/>
                    Cancelar
                </Button>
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
