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
import Axios from '../config/axios';
import Alerta from '../components/alert';
import FileInput from '../components/forms/fileInput';
import { useRouter } from 'next/router';

const Page = () => {


  const [nombre, setNombre] = useState('');
  const [error, setError] = useState('');
  const [modelos, setModelos] = useState({});
  const [productos, setProductos] = useState({});
  const [modeloId, setModeloId] = useState('');
  const [productoId, setProductoId] = useState('');
  const [message, setMessage] = useState('');
  const [image, setImage] = useState('');
  const Router = useRouter();

  useEffect(() => {
    const obtenerModelos = async () => {
      /*       try { */
      const models = await Axios.get('modelos');
      setModelos(models.data);
      // Aquí puedes hacer lo que necesites con models

      const products = await Axios.get('productos');
      setProductos(products.data);
      // Aquí puedes hacer lo que necesites con products
      /*       } catch (error) {
        console.error("Error al obtener los modelos o  productos: ", error);
      } */
    };
    obtenerModelos();

    // console.log('modelos: ', modelos)
  }, [])

  const cancel = () => {
    Router
      .push('/etiquetas')
      .catch(console.error);
  };
  const submit = async (e) => {
    try {

      e.preventDefault();
      const response = await Axios.post('etiquetas', { nombre, modeloId, productoId, image });
      if (response.status == 201 || response.status == 200) {
        setMessage(response.data.mensaje)
        cancel();
      } else {
        setError('Parece que algo ha salido mal')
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
                        key={option.id}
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
                  onChange={e => { setProductoId(e.target.value) }}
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

              <FileInput setImage={setImage} />
              <Button
                color="primary"
                variant="contained"
                onClick={submit}
              >
                Crear etiqueta
              </Button>
              {/* </form> */}
              <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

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
