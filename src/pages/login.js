import Head from 'next/head';
import NextLink from 'next/link';
import Router from 'next/router';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Box, Button, Container, Link, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import Alerta from '../components/alert'
import Axios from '../config/axios';
import { EncryptData } from '../config/Crypt';
import { cookies } from '../utils/cookies';
import img from "../../public/static/images/logo/logoBit.png";

const Login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {

      const response = await Axios.post('login', { email, password });
      if (response.status == 403) {
        return setError('Algo salió mal, comprueba el correo o la contraseña');
      } else if (response.status == 500) {
        setError('ups, algo salió mal, contacta con soporte');
      } else {
        const crypt = JSON.stringify(response.data.user);
        const user = EncryptData(crypt);

        // const user = AES.encrypt(JSON.stringify(response.data.user), '12341234').toString();

        localStorage.setItem('token', JSON.stringify(response.data.accessToken));
        localStorage.setItem('user', user);
        const cookie = cookies.set('user', { id: response.data.user.id, });
        const role = cookies.set('role', { id: response.data.user.role[0].id });
        Router
          .push('/')
          .catch(console.error);
      }

    } catch (error) {
      console.error(error);
      if (error.response) {
        const { status } = error.response
        if (status == 403) {
          setError('Algo salió mal, comprueba el correo o la contraseña');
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
      password: Yup
        .string()
        .max(255)
        .required('La contraseña es requerida')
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
        <title>Login</title>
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
                <img src={img.src} alt='logo-vision' style={{width: '40%'}}/>
              </Box>
              <Typography
                color="textPrimary"
                variant="h4"
              >
                Iniciar Sesión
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
              <TextField
                error={Boolean(formik.touched.password && formik.errors.password)}
                fullWidth
                helperText={formik.touched.password && formik.errors.password}
                label="Contraseña"
                margin="normal"
                name="password"
                onInput={e => { setPassword(e.target.value) }}
                onBlur={formik.handleBlur}
                onChange={formik.handleChange}
                type="password"
                value={formik.values.password}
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
                  Iniciar Sesión
                </Button>
              </Box>
              <Typography
                color="textSecondary"
                variant="body2"
              >
                olvidaste tu contraseña?
                {' '}
                <NextLink
                  href="/password-recover"
                >
                  <Link
                    to="/register"
                    variant="subtitle2"
                    underline="hover"
                    sx={{
                      cursor: 'pointer'
                    }}
                  >
                    Recuperala aquí
                  </Link>
                </NextLink>
              </Typography>
            </Box>
          </form>
          {error && (

            <div>
              <Alerta message="" setMessage="" error={error} setError={setError} />
            </div>
          )}
        </Container>
      </Box>
    </>
  );
};

export default Login;
