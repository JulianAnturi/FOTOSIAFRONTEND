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

  const User = DecryptUser()
  const [data, setData] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [enterprise, setEnterprise] = useState('');
  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      regional: '',
      telefono: '',
      estado: 1,
      empresaId: User.empresaId,
      empresaIdCeluweb: User.empresa.empresaIdCeluweb
    },

    validationSchema: Yup.object({

      username: Yup.string().max(255).required('El campo nombre es requerido'),
      email: Yup.string().max(255).required('El campo email es requerido'),
      password: Yup.string().max(255).required('El campo contraseña es requerido'),
      regional: Yup.string().max(255).required('El campo regional es requerido'),
      telefono: Yup.string().max(255).required('El campo teléfono es requerido'),
      estado: Yup.string().max(255).required('El campo estado es requerido'),
      // empresaId: Yup.number().required('Por favor seleccione una empresa'),
      // empresaIdCeluweb: Yup.string().max(255).required('El campo empresaIdCeluweb es requerido'),

    }),
  });
  useEffect(() => {
    setData(formik.values);
  }, [formik])

  useEffect(() => {
    const getEnterprises = async () => {
      try {
        const enterprise = await Axios.get('empresas');
        setEnterprise(enterprise.data);
      } catch (error) {
        console.error("Error al obtener los datos de empresas: ", error);
      }
    };
    getEnterprises();
  }, [])

  return (
    <>
      <Head>
        <title>
          Crear usuarios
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
            Crear usuarios
          </Typography>
          <Card>
            <CardContent>
              <form >
                <TextField
                  error={Boolean(formik.touched.username && formik.errors.username)}
                  fullWidth
                  helperText={formik.touched.username && formik.errors.username}
                  label="Nombre"
                  margin="normal"
                  name="username"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setUsername(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.email && formik.errors.email)}
                  fullWidth
                  helperText={formik.touched.email && formik.errors.email}
                  label="Email"
                  margin="normal"
                  name="email"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setEmail(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.password && formik.errors.password)}
                  fullWidth
                  helperText={formik.touched.password && formik.errors.password}
                  label="Contraseña"
                  margin="normal"
                  name="password"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setPassword(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.regional && formik.errors.regional)}
                  fullWidth
                  helperText={formik.touched.regional && formik.errors.regional}
                  label="Regional"
                  margin="normal"
                  name="regional"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setRegional(e.target.value)}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.telefono && formik.errors.telefono)}
                  fullWidth
                  helperText={formik.touched.telefono && formik.errors.telefono}
                  label="Teléfono"
                  margin="normal"
                  type='number'
                  name="telefono"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setTelefono(e.target.value)}
                  variant="outlined"
                />
                {/*                 <TextField
                  error={Boolean(formik.touched.empresaId && formik.errors.empresaId)}
                  fullWidth
                  helperText={formik.touched.empresaId && formik.errors.empresaId}
                  label="Empresa"
                  margin="normal"
                  name="empresaId"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  // onInput={e => setEmpresaId(e.target.value)}
                  variant="outlined"
                /> */}
                {/* {enterprise && enterprise.length > 0 && (
                  <TextField
                    fullWidth
                    label="Empresa"
                    name="empresaId"
                    onChange={formik.handleChange}
                    required
                    select
                    SelectProps={{ native: true }}
                    variant="outlined"
                  >
                    <option></option>
                    {enterprise.map((option) => (
                      <option
                        key={option.id}
                        value={option.id}
                      >
                        {option.nombre}
                      </option>
                    ))}
                  </TextField>
                )} */}
                {/*                 <TextField
                  error={Boolean(formik.touched.empresaIdCeluweb && formik.errors.empresaIdCeluweb)}
                  fullWidth
                  helperText={formik.touched.empresaIdCeluweb && formik.errors.empresaIdCeluweb}
                  label="Empresa Celuweb"
                  margin="normal"
                  name="empresaIdCeluweb"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  onInput={e => setEmpresaIdCeluweb(e.target.value)}
                  variant="outlined"
                />
 */}

                <Box sx={{ display: 'flex', gap: 3, flexDirection: 'column' }}>
                  <CreateAndCancel model="usuario" endpoint="user" data={formik.values} />
                  <div>
                    <p>Puedes descarga e importa tus usarios en excel</p>
                    <hr />
                  </div>
                  <ImportAndExport model="usuario" endpoint="user" />
                </Box>
              </form>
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
