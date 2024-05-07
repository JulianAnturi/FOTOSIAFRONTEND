import Head from 'next/head';
import NextLink from 'next/link';
import Router from 'next/router';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { API } from '../config/links';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import React, { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Container,
  FormHelperText,
  Link,
  TextField,
  Typography
} from '@mui/material';
import Alerta from '../components/alert';
import Axios from '../config/axios';
import Cookies from 'universal-cookie';




const Register = () => {



  // const [error, setError] = useState(null);
  const [errores, setErrores] = useState([]);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');


  const submit = async (e) => {
    try {

      e.preventDefault();
      // let validation = await formik.validateForm();
      let form = {
        username,
        email,
        password,
        'empresaId': 3,
        'regional': 'nowhere',
        'estado': 1,
        'telefono': 1233456
      };
      const response = await Axios.post(`register`, form);
      console.log(response.status);
      const content = response
      console.log(content);
      // setMessage(content.data.mensaje);
      if (response.status == 200 || response.status == 201) {
        console.log('im in ')
        let date = new Date();
        date.setTime(date.getTime() + (12 * 60 * 60 * 1000));
        let expires = "; expires=" + date.toUTCString();
        document.cookie = "help=true" + expires + "; path=/";
 /*       Router
          .push('/') */
      }else {
        setError('Ups ocurrió un error');
      }
    } catch (error) {
      if(error.response.status == 422){
        setError('el nombre de usuario o el correo electrónico ya existe');
      }else{
        throw error
      }
    }
  }





  const formik = useFormik({
    initialValues: {
      email: '',
      username: '',
      password: '',
      policy: false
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
        .required('Password es requerido'),
      policy: Yup
        .boolean()
        .oneOf(
          [true],
          'This field must be checked'
        )
    }),
  });

  return <>
    <Head>
      <title>
        Register | Material Kit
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
        <NextLink href="/" passHref legacyBehavior>
          <Button
            component="a"
            startIcon={<ArrowBackIcon fontSize="small" />}
          >
            Dashboard
          </Button>
        </NextLink>
        <form onSubmit={submit} >
          <Box sx={{ my: 3 }}>
            <Typography
              color="textPrimary"
              variant="h4"
            >
              Crea una cuenta nueva
            </Typography>
            <Typography
              color="textSecondary"
              gutterBottom
              variant="body2"
            >
              Usa tu email para crear una cuenta
            </Typography>
          </Box>
          <TextField
            error={Boolean(formik.touched.username && formik.errors.username)}
            fullWidth
            helperText={formik.touched.username && formik.errors.username}
            label="Nombre de usuario"
            margin="normal"
            name="username"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            onInput={e => setUsername(e.target.value)}
            // value={formik.values.username}
            // value="Francisco"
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
            onInput={e => setEmail(e.target.value)}
            onChange={formik.handleChange}

            type="email"
            // value={formik.values.email}
            // value="franco@gmail.com"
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
            onInput={e => setPassword(e.target.value)}
            type="password"
            // value='12341234'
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
              name="policy"
              onInput={formik.handleChange}
            />
            <Typography
              color="textSecondary"
              variant="body2"
            >
              He leído los
              {' '}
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
          {Boolean(formik.touched.policy && formik.errors.policy) && (
            <FormHelperText error>
              {formik.errors.policy}
            </FormHelperText>
          )}
          <Box sx={{ py: 2 }}>
            <Button
              color="primary"
              disabled={formik.isSubmitting}
              // onClick={sendData}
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
        </form>
        <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

      </Container>
    </Box>
  </>;
};


export default Register;
