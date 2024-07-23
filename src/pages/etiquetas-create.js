import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import {
  Box,
  Container,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,

} from '@mui/material';
import { useRouter } from 'next/router';
import SaveIcon from '@mui/icons-material/Save';
import AlertDialog from '../components/Helpers/AlertDialog';
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Axios from '../config/axios';
import FileInput from '../components/forms/fileInput';
import CreateAndCancel from '../components/forms/CreateAndCancel';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';
import Alerta from '../components/alert';

const Page = () => {
  const Router = useRouter();
  const [nombre, setNombre] = useState('');
  const [modelos, setModelos] = useState({});
  const [productos, setProductos] = useState({});
  const [modeloId, setModeloId] = useState('');
  const [productoId, setProductoId] = useState('');
  const [image, setImage] = useState('');
  const [data, setData] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {

    const allFieldsFilled = Object.values(data).every(value => value !== '' && value !== null && value !== undefined);

    if (!allFieldsFilled) {
      setError('Por favor rellena todos los campos para continuar.');
      return;
    }

    try {
      const response = await Axios.post(`etiquetas`, data);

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
      .push('/etiquetas')
      .catch(console.error);
  };

  useEffect(() => {
    const obtenerModelos = async () => {
      try {
        const models = await Axios.get('modelos');
        setModelos(models.data);
        const products = await Axios.get('productos');
        setProductos(products.data);
      } catch (error) {
        console.error("Error al obtener los modelos o  productos: ");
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


  useEffect(() => {
    formik.values.image = image;
    setData(formik.values);
  }, [formik])

  return (

    <>
      <Head>
        <title>
          Crear etiquetas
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
            Crear etiqueta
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
              <Box sx={{ paddingBottom: '10px' }}>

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

              <AlertDialog title="Estás seguro que deseas crear etiqueta" handleAction={submit} actionButton="Crear etiqueta" color="primary" icon={<SaveIcon />} sx={{ mr: '10px' }} >
                <Typography variant='text' padding={3} >Al crear la etiquetas serás redirigido a la tabla y podrás ver la etiqueta creada en el primer registro.</Typography>
              </AlertDialog>
              <Button
                sx={{ marginLeft: '10px' }}
                color="error"
                variant="contained"
                onClick={cancel}
              >
                <DoDisturbOnIcon />
                Cancelar
              </Button>

              <Box sx={{paddingTop: 2}}>
                <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
              </Box>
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