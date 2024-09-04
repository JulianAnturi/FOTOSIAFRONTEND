import Head from 'next/head';
import NextLink from 'next/link';
import Router from 'next/router';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Box, Button, Container, Link, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import Alerta from '../components/alert'
import Axios from '../config/axios'
import { EncryptData } from '../config/Crypt';
import WEB from '../config/links';
import { cookies } from '../utils/cookies';
import img from "../../public/static/images/logo/logoBit.png";

const Login = () => {

  const [email, setEmail] = useState('');
  // console.log(`${WEB}password/email`);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try {

      const response = await Axios.post(`password/email`, { email });
      console.log(response);
      if (response.status == 200) {
        setMessage(response.data.message);
      }


    } catch (error) {
      console.error(error);
      if (error.response) {
        const { status } = error.response
        if (status == 422 && error.response.data.error == 'Please wait before retrying.') {
          setError('la solicitud se realizó recientemente, por favor intente más tarde')
          console.log(error.response.data.error);
        } else if (status == 422) {
          setError('El correo electrónico no esta registrado');

        } else {

          setError('ups, algo salio mal, contacta con soporte');
        }
      }
    }
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: Yup.object({
      email: Yup
        .string()
        .email('Ingresa un email valido')
        .max(255)
        .required('El correo electrónico es requerido'),

    }),
    onSubmit: () => {
      Router
        .push('/')
        .catch(console.error);
    }
  });

  return (
    <>
      <Head>
        <title>Restablecer contraseña</title>
      </Head>
      <Box
        component="main"
        sx={{
          alignItems: 'center',
          display: 'flex',
          flexGrow: 1,
          minHeight: '100%'
        }}
      >
        <Container maxWidth="sm">

          <form onSubmit={submit}>
            <Box sx={{ my: 3, textAlign: 'center', boxShadow: '0px 20px 50px gray', borderRadius: 2, padding: 3 }}>

              <Box sx={{ my: 3, textAlign: 'center' }}>
                {/* <Logo color="#0033a1"
                  sx={{

                    height: 80,
                    width: 80,
                  }}
                /> */}
                <img src={img.src} alt='logo-vision' style={{ width: '40%' }} />
              </Box>
              <Typography
                color="textPrimary"
                variant="h4"
              >
                Restablecer Contraseña
              </Typography>
              <TextField
                error={Boolean(formik.touched.email && formik.errors.email)}
                fullWidth
                helperText={formik.touched.email && formik.errors.email}
                label="Correo Electrónico"
                margin="normal"
                name="email"
                onInput={e => { setEmail(e.target.value) }}
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                type="email"
                value={formik.values.email}
                variant="standard"
              />
              <Box sx={{ py: 4 }}>
                <Button
                  color="primary"
                  disabled={formik.isSubmitting}
                  fullWidth
                  size="large"
                  type="submit"
                  variant="contained"
                >

                  Restablecer Contraseña
                </Button>
              </Box>
            </Box>
          </form>
          {error && (

            <div>
              <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
            </div>
          )}
        </Container>
      </Box>
    </>
  );
};

export default Login;
