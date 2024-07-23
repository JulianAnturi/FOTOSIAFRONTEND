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
  // console.log(item);
  const router = useRouter();

  const [image, setImage] = useState('');
  const [video, setVideo] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [model, setModel] = useState({
    nombre: '',
    Nit: '',
    web: '',
    estado: '',
    empresaIdCeluweb: '',

  });



  useEffect(() => {

    if (JSON.parse(router.query.item)) {
      setModel(JSON.parse(router.query.item));
    }
  }, [router.query.item]);

  // JSON.parse(model)

  const cancel = () => {
    router.push('/empresas').catch(console.error);
  };

  const submit = async (values) => {
    image.length > 10 ? formik.values.image = image : '';
    const response = await Axios.patch(`empresas/${model.id}`, formik.values);
    // console.log(response);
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
      Nit: model.Nit,
      web: model.web,
      estado: model.estado,
      empresaIdCeluweb: model.empresaIdCeluweb,
    },

    enableReinitialize: true,
    validationSchema: Yup.object({
      nombre: Yup.string().max(255).required('El nombre de la empresa es requerido'),
      Nit: Yup.string().max(255).required('El nit es requerido'),
      empresaIdCeluweb: Yup.string().max(255).required('la empresaIdCeluweb es requerida'),
    }),
    onSubmit: submit,
  });

  return (
    <>
      <Head>
        <title>Editar empresas</title>
      </Head>
      <Box component="main" sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth={false}>
          <Card>
            <Typography sx={{ m: 1 }} variant="h4">
              Editar empresa
            </Typography>
            <CardContent>
              <form onSubmit={formik.handleSubmit}>
                <TextField
                  id='nombre'
                  key='nombre'
                  error={Boolean(formik.touched.nombre && formik.errors.nombre)}
                  fullWidth
                  helperText={formik.touched.nombre && formik.errors.nombre}
                  label="Nombre de empresa"
                  margin="normal"
                  name="nombre"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.nombre}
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
                  value={formik.values.Nit}
                  variant="outlined"
                />

                <TextField
                  error={Boolean(formik.touched.web && formik.errors.web)}
                  fullWidth
                  helperText={formik.touched.web && formik.errors.web}
                  label="Url de página web"
                  margin="normal"
                  name="web"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.web}
                  variant="outlined"
                />
                <TextField
                  error={Boolean(formik.touched.empresaIdCeluweb && formik.errors.empresaIdCeluweb)}
                  fullWidth
                  helperText={formik.touched.empresaIdCeluweb && formik.errors.empresaIdCeluweb}
                  label="EmpresaIdCelweb"
                  margin="normal"
                  name="empresaIdCeluweb"
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  value={formik.values.empresaIdCeluweb}
                  variant="outlined"
                />
                <AlertDialog
                  title="¿Estás seguro que deseas editar el empresa?"
                  handleAction={formik.handleSubmit}
                  actionButton="Editar empresa"
                  color="primary"
                  icon={<SaveIcon />}
                >
                  <Typography variant='text' padding={3}>
                    Al editar el empresa serás redirigido a la tabla y podrás ver el empresa actualizado en el primer registro.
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