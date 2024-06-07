import Head from 'next/head';
import Axios from '../config/axios'
import AlertDialog from '../components/Helpers/AlertDialog';
import FileInput from '../components/forms/fileInput';
import { DashboardLayout } from '../components/dashboard-layout';
import Alerta from '../components/alert';
import {
  Box,
  Container,
  Button,
  Card,
  CardContent,
  TextField,
  Typography
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';
import { useRouter } from 'next/router';
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';

const Page = ({ item }) => {
  const router = useRouter();

  const [image, setImage] = useState('');
  const [video, setVideo] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [model, setModel] = useState({
    nombre: '',
    descripcion: '',
    userId: '',
    estado: '',
    image: '',
    urlVideo: '',
  });



  useEffect(() => {

    if (JSON.parse(router.query.item)) {
      setModel(JSON.parse(router.query.item));
    }
  }, [router.query.item]);

  // JSON.parse(model)

  const cancel = () => {
    router.push('/modelos').catch(console.error);
  };

  const submit = async (values) => {
    image.length > 10 ? formik.values.image = image : '';
    console.log(formik.values.image);
    const response = await Axios.patch(`modelos/${model.id}`, formik.values);
    console.log(response);
    if (response.status == 200) {
      setMessage(response.data.mensaje)
      cancel();
    } else {
      setError('Parece que algo ha salido mal')
    }
  };

  const formik = useFormik({
    initialValues: {
      nombre: model.nombre,
      descripcion: model.descripcion,
      userId: model.userId,
      estado: model.estado,
      image: model.url,
      urlVideo: model.urlVideo,
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      nombre: Yup.string().max(255).required('El nombre del modelo es requerido'),
      descripcion: Yup.string().max(255).required('La descripción es requerida'),
    }),
    onSubmit: submit,
  });

  return (
    <>
      <Head>
        <title>Editar modelos</title>
      </Head>
      <Box component="main" sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth={false}>
          <Card>
            <Typography sx={{ m: 1 }} variant="h4">
              Editar modelo
            </Typography>
            <CardContent>
              <form onSubmit={formik.handleSubmit}>
                <TextField
                  id='nombre'
                  key='nombre'
                  error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                  fullWidth
                  helperText={formik.touched.nombre && formik.errors.nombre}
                  label="Nombre de modelo"
                  margin="normal"
                  name="nombre"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.nombre}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.descripcion && formik.errors.descripcion)}
                  fullWidth
                  helperText={formik.touched.descripcion && formik.errors.descripcion}
                  label="Descripción"
                  margin="normal"
                  name="descripcion"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.descripcion}
                  variant="outlined"
                />

                <TextField
                  error={Boolean(formik.touched.urlVideo && formik.errors.urlVideo)}
                  fullWidth
                  helperText={formik.touched.urlVideo && formik.errors.urlVideo}
                  label="url de video"
                  margin="normal"
                  name="urlVideo"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.urlVideo}
                  variant="outlined"
                />
                <FileInput type='image/*' setImage={setImage} />
                <AlertDialog
                  title="¿Estás seguro que deseas editar el modelo?"
                  handleAction={formik.handleSubmit}
                  actionButton="Editar modelo"
                  color="primary"
                  icon={<SaveIcon />}
                >
                  <Typography variant='text' padding={3}>
                    Al editar el modelo serás redirigido a la tabla y podrás ver el modelo actualizado en el primer registro.
                  </Typography>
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
              </form>
              <br />
              <br />
              <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

            </CardContent>
          </Card>
        </Container>
      </Box>
    </>
  );
};

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;