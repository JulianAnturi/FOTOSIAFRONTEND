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
  SvgIcon, Typography, Alert
} from '@mui/material';
import { fetchServer } from '../utils/FetchServer';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { API } from '../config/links';




const Page = () => {


  const [nombre, setNombre] = useState('');
  const [errores, setErrores] = useState('');
  const [modelos, setModelos] = useState({});
  const [productos, setProductos] = useState({});
  const [modeloId, setModeloId] = useState('');
  const [productoId, setProductoId] = useState('');
  const [message, setMessage] = useState('');


  useEffect(() => {
    const obtenerModelos = async () => {
      try {
        const models = await fetchServer('GET', `${API}modelos`);
        setModelos(models);
        // Aquí puedes hacer lo que necesites con models
      } catch (error) {
        console.error("Error al obtener los modelos: ", error);
      }
      try {
        const products = await fetchServer('GET', `${API}productos`);
        setProductos(products);
        console.log(products)
        console.log(productos)
        // Aquí puedes hacer lo que necesites con products
      } catch (error) {
        console.error("Error al obtener los productos: ", error);
      }
    };
    obtenerModelos();

    // console.log('modelos: ', modelos)
  }, [])
  /*   const [formData, setFormData] = useState({});
    
    useEffect(() => {
      console.log('formData actualizado:', formData);
    }, [formData]);
  
    const createResource = ()=>{
      fetchServer('POST', `${API}etiquetas`, formData)
    }
   */
  const submit = async (e) => {
    try {

      e.preventDefault();
      const response = await fetch(`${API}etiquetas`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          nombre,
          modeloId,
          productoId
        })


      });
      
      const content = await response.json();
      setMessage(content.message)
      setTimeout(() => { setMessage('') }, 5000)
      if (response.status !== 200) {
        // setErrores(Object.values(content.errors).flat());
      } else {
        Router
          .push('/etiquetas')
          .catch(console.error);
      }
    } catch (error) {
      console.log(error)
      throw error
    } 
    console.log('clicked')
  }
  const formik = useFormik({
    initialValues: {
      nombre: '',
      productoId: '',
      modeloId
    },
    validationSchema: Yup.object({
      nombre: Yup
        .string()
        .max(255)
        .required('El campo nombre es requerido'),
      modeloId: Yup
        .string()
        .max(255)
        .required('El campo modelo es requerido'),

      productoId: Yup
        .string()
        .max(255)
        .required('El campo producto es requerido'),

    }),
  });


  // let  handleFormChange=(newValues)=>{

  // }



  return (

    <>
      <Head>
        <title>
          Crear Etiquetas | Material Kit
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
            Crear Etiqueta
          </Typography>
          <Card>
            <CardContent>
              {/* <form > */}

                <TextField
                  error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                  fullWidth
                  helperText={formik.touched.nombre && formik.errors.nombre}
                  label="Nombre de etiqueta"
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
                <div className='m-2'>

                {modelos && modelos.length > 0 && (
                  <TextField
                  fullWidth
                  label="Modelo"
                  name="modeloId"
                  onChange={e => setModeloId(e.target.value)}
                  required
                  select
                  SelectProps={{ native: true }}
                  // value={values.modeloId}
                  variant="outlined"
                  >
                    <option></option>
                    {modelos.map((option) => (
                      <option
                        key={option.nombre}
                        value={option.id}
                        >
                        {option.nombre}
                      </option>
                    ))}
                  </TextField>

)}
</div>

                {productos && productos.length > 0 && (
                  <TextField
                  fullWidth
                  label="Producto"
                    name="productoId"
                    onChange={e =>{setProductoId(e.target.value)}}
                    required
                    select
                    SelectProps={{ native: true }}
                    // value={values.productoId}
                    variant="outlined"
                  >
                    <option></option>
                    {productos.map((option) => (
                      <option
                        key={option.nombre}
                        value={option.id}
                      >
                        {option.nombre}
                      </option>
                    ))}
                  </TextField>

                )}
                <Button
                  color="primary"
                  variant="contained"
                  onClick={submit}
                >
                  Crear etiqueta
                </Button>
              {/* </form> */}

            </CardContent>
          </Card>

        </Container>
        {message && (
                <Alert severity="success">{message}</Alert>
              )}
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
