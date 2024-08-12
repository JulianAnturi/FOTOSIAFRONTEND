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

import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import CreateAndCancel from '../components/forms/CreateAndCancel';
import Axios from '../config/axios';
import ImportAndExport from '../components/forms/ImportAndExport';
import { DecryptUser } from '../config/Crypt';
const Page = () => {



  const [data, setData] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [enterprise, setEnterprise] = useState('');
  // const [user, setUser] = useState('');
  
 
  // console.log(setEnterprise());
const modalValues = ['codigoUsuario', 'codigoCliente', 'diaVisita', 'orden', 'fecha'];
  const formik = useFormik({
    initialValues: {
      codigoUsuario: '',
      codigoCliente: '',
      diaVisita: '',
      orden: '',
      fecha: '',
      estado: 1,
      empresaId: enterprise, 
      horaLLegada: '',
      horaFin: ''
    },

    validationSchema: Yup.object({

      codigoUsuario: Yup.string().max(255).required('El campo nombre es requerido'),
      codigoCliente: Yup.string().max(255).required('El campo codigoCliente es requerido'),
      diaVisita: Yup.string().max(255).required('El campo contraseña es requerido'),
      orden: Yup.string().max(255).required('El campo orden es requerido'),
      fecha: Yup.string().max(255).required('El campo teléfono es requerido'),
      estado: Yup.string().max(255).required('El campo estado es requerido'),
      // empresaId: Yup.number().required('Por favor seleccione una empresa'),
      // horaLLegada: Yup.string().max(255).required('El campo horaLLegada es requerido'),

    }),
  });
 
  useEffect(()=>{
    formik.values.empresaId = DecryptUser().empresaId;
  },[]);
  
  useEffect(() => {
    setData(formik.values);
  }, [formik])
  
  return (
    <>
      <Head>
        <title>
          Crear ruteros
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
            Crear ruteros
          </Typography>
          <Card>
            <CardContent>
                {/* <TextField
              <form >
                  error={Boolean(formik.touched.codigoUsuario && formik.errors.codigoUsuario)}
                  fullWidth
                  helperText={formik.touched.codigoUsuario && formik.errors.codigoUsuario}
                  label="Nombre"
                  margin="normal"
                  name="codigoUsuario"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setUsername(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.codigoCliente && formik.errors.codigoCliente)}
                  fullWidth
                  helperText={formik.touched.codigoCliente && formik.errors.codigoCliente}
                  label="Email"
                  margin="normal"
                  name="codigoCliente"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setEmail(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.diaVisita && formik.errors.diaVisita)}
                  fullWidth
                  helperText={formik.touched.diaVisita && formik.errors.diaVisita}
                  label="Contraseña"
                  margin="normal"
                  name="diaVisita"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setPassword(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.orden && formik.errors.orden)}
                  fullWidth
                  helperText={formik.touched.orden && formik.errors.orden}
                  label="Regional"
                  margin="normal"
                  name="orden"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setRegional(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.fecha && formik.errors.fecha)}
                  fullWidth
                  helperText={formik.touched.fecha && formik.errors.fecha}
                  label="Teléfono"
                  margin="normal"
                  name="fecha"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setTelefono(e.target.value)}
                  variant="outlined"
                  />
                  </form>
                  <CreateAndCancel model="usuario" endpoint="user" data={formik.values} />
 */}

                <Box sx={{ display: 'flex', gap: 3, flexDirection: 'column' }}>
                  <div>
                    <p>Puedes descargar el formato para exportar los ruteros en excel</p>
                    <hr />
                  </div>
                  <ImportAndExport model="ruteros" urlFile="plantilla_rutero.xlsx" endpoint="import-ruteros" />
                </Box>
            </CardContent>
          </Card>

        </Container>
      </Box >
    </>
  )
}

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
