import Head from 'next/head';
// import { CustomerListResults } from '../components/customer/customer-list-results';
import { MisionesListResults } from '../components/mision/mision-list-results';
import { MisionesListToolbar } from '../components/mision/mision-list-toolbar';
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

import { fetchServer } from '../utils/FetchServer';
import { InputText } from '../components/forms/InputText';
import CustomizedSteppers from '../components/step-content';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';




const Page = () => {

  const [nombre, setNombre] = React.useState('');
  const [errores, setErrores] = React.useState('');
  const [Nit, setNit] = React.useState('');
  const [web, setWeb] = React.useState('');

  /*   const [formData, setFormData] = useState({});
    
    useEffect(() => {
      console.log('formData actualizado:', formData);
    }, [formData]);
  
    const createResource = ()=>{
      fetchServer('POST', 'http://127.0.0.1:8000/api/empresas', formData)
    }
   */
  const submit = async (e) => {
    try {

      e.preventDefault();
      const response = await fetch('http://127.0.0.1:8000/api/empresas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          nombre,
          Nit,
          web,
          estadoId: 1
        })

      });
      const content = await response.json();

       if (response.status !== 200) {
        // setErrores(Object.values(content.errors).flat());
      } else {
        Router
          .push('/empresas')
          .catch(console.error);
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
          Crear empresas | Material Kit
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
                <Button
                  color="primary"
                  variant="contained"
                  onClick={submit}
                >
                  Crear Empresa
                </Button>
              </form>
              {errores && errores.length > 0 && (
                <div>
                  {errores.map((error, index) => (
                    <p key={index} style={{ color: 'red' }}>{error}</p>
                  ))}
                </div>
              )}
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
