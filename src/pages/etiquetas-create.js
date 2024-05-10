import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import {
  Box,
  Container,
  Button,
  Card,
  CardContent,
  TextField,
  Typography, Alert
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Axios from '../config/axios';
import FileInput from '../components/forms/fileInput';
import CreateAndCancel from '../components/forms/CreateAndCancel';

const Page = () => {
  
  const [nombre, setNombre] = useState('');
  const [modelos, setModelos] = useState({});
  const [productos, setProductos] = useState({});
  const [modeloId, setModeloId] = useState('');
  const [productoId, setProductoId] = useState('');
  const [image, setImage] = useState('');
  const [data,setData] = useState({});

  useEffect(() => {
    const obtenerModelos = async () => {
      try {
        const models = await Axios.get('modelos');
        setModelos(models.data);
        const products = await Axios.get('productos');
        setProductos(products.data);
      } catch (error) {
        console.log("Error al obtener los modelos o  productos: "  );
      }
    };
    obtenerModelos();
  }, [])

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

   
     useEffect(()=>{
      formik.values.image = image;
    setData(formik.values);
      console.log(formik.values);
   },[formik])

  return (

    <>
      <Head>
        <title>
          Crear Etiquetas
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

              <TextField
                error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                fullWidth
                helperText={formik.touched.nombre && formik.errors.nombre}
                label="Nombre de etiqueta"
                margin="normal"
                name="nombre"
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                variant="outlined"
                required
              />
              <Box sx={{paddingBottom: '10px'}}>

                {modelos && modelos.length > 0 && (
                  <TextField
                    fullWidth
                    label="Modelo"
                    name="modeloId"
                    onChange={formik.handleChange}
                    required
                    select
                    SelectProps={{ native: true }}
                    variant="outlined"
                  >
                    <option></option>
                    {modelos.map((option) => (
                      <option
                        key={option.id}
                        value={option.id}
                      >
                        {option.nombre}
                      </option>
                    ))}
                  </TextField>

                )}
              </Box>

              {productos && productos.length > 0 && (
                <TextField
                  fullWidth
                  label="Producto"
                  name="productoId"
                  onChange={formik.handleChange}
                  required
                  select
                  SelectProps={{ native: true }}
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

              <FileInput setImage={setImage} />
              <CreateAndCancel data={data} model="etiqueta" />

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