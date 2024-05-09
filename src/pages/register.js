import Head from 'next/head';
import NextLink from 'next/link';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import React, { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Container,
  Link,
  TextField,
  Typography
} from '@mui/material';
import Alerta from '../components/alert';
import Axios from '../config/axios';
import { helpTourCookie, cookies } from '../utils/cookies';
import { useRouter } from 'next/router';
const Register = () => {
  const Router = useRouter();

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (form) => {
    try {
      const response = await Axios.post(`register`, form);
      console.log(response);
      console.log(response.user);
      console.log(response.data.user.id);
      if (response.status == 200 || response.status == 201) {
        helpTourCookie();
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', JSON.stringify(response.data.accessToken));
        cookies.set('user', { id: response.data.user.id });
        Router.push('/').catch(console.error);
      } else {
        setError('Ups ocurrió un error');
      }
    } catch (error) {

      if (error.hasOwnProperty('response') && error.response.status == 422) {
        setError('el nombre de usuario o el correo electrónico ya existe');
      } else {
        throw error
      }
    }
  }

  const formik = useFormik({
    initialValues: {
      email: '',
      username: '',
      policy: false,
      password: ''
    },
    validationSchema: Yup.object({
      email: Yup
        .string()
        .email('El email debe ser valido')
        .max(255)
        .required('El email es requerido'),

      username: Yup
        .string()
        .max(255)
        .required('El nombre es requerido'),

      password: Yup
        .string()
        .max(255)
        .required('La contraseña  es requerida'),

      policy: Yup
        .boolean()
        .oneOf([true], 'Debes aceptar los términos y condiciones')
    }),
    onSubmit: (formValues) => {
      formValues.regional = "nowhere";
      formValues.telefono = 1233456;
      formValues.estado = 3;
      formValues.empresaId = 2;
      submit(formValues)
    }
  });

  return <>
    <Head>
      <title>
        Register
      </title>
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

        <form onSubmit={formik.handleSubmit} >

          <Box sx={{ my: 3, textAlign: 'center', boxShadow: '0px 20px 50px gray', borderRadius: 2, padding: 3 }}>
            <Typography
              color="textPrimary"
              variant="h4"
            >
              Crea una cuenta nueva
            </Typography>
           
            <TextField
              error={Boolean(formik.touched.username && formik.errors.username)}
              fullWidth
              helperText={formik.touched.username && formik.errors.username}
              label="Nombre de usuario"
              margin="normal"
              name="username"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              variant="outlined"
            />
            <TextField
              error={Boolean(formik.touched.email && formik.errors.email)}
              fullWidth
              helperText={formik.touched.email && formik.errors.email}
              label="Correo electrónico"
              margin="normal"
              name="email"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              type="email"
              variant="outlined"
            />
            <TextField
              error={Boolean(formik.touched.password && formik.errors.password)}
              fullWidth
              helperText={formik.touched.password && formik.errors.password}
              label="contraseña"
              onChange={formik.handleChange}
              margin="normal"
              name="password"
              onBlur={formik.handleBlur}
              type="password"
              variant="outlined"
            />

            <Box
              sx={{
                alignItems: 'center',
                display: 'flex',
                ml: -1
              }}
            >
              <Checkbox
                checked={formik.values.policy}
                error={formik.errors.policy}
                onChange={(e) => formik.setFieldValue('policy', e.target.checked)}
              />

              <Typography
                color="textSecondary"
                variant="body2"
              >
                He leído los{' '}
                <NextLink href="#" passHref legacyBehavior>
                  <Link
                    color="primary"
                    underline="always"
                    variant="subtitle2"
                  >
                    Términos y condiciones
                  </Link>
                </NextLink>
              </Typography>
            </Box>
            {formik.touched.policy && formik.errors.policy && (
              <Typography color="error" variant="body2">
                {formik.errors.policy}
              </Typography>
            )}
            <Box sx={{ py: 2 }}>
              <Button
                color="primary"
                fullWidth
                size="large"
                type="submit"
                variant="contained"
              >
                Crea tu cuenta
              </Button>
            </Box>
            <Typography
              color="textSecondary"
              variant="body2"
            >
              Ya tienes  cuenta?
              {' '}
              <NextLink href="/login" passHref legacyBehavior>
                <Link
                  variant="subtitle2"
                  underline="hover"
                >
                  Iniciar sesión
                </Link>
              </NextLink>
            </Typography>
          </Box>
        </form>
        <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

      </Container>
    </Box>
  </>;
};

export default Register;