import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { Button, Typography, TextField, Box, RadioGroup, FormControlLabel, Radio, Checkbox, Grid } from '@mui/material';
import { Formik, useFormik } from 'formik';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import SaveIcon from '@mui/icons-material/Save';
import { bgcolor, display, margin, width } from '@mui/system';
import { DecryptUser } from '../../config/Crypt';
// import { MisionItemsPage1 } from '../components/TourSteps/misionStep';

import Tour from '../Tour';
import { MisionItemsPage1 } from '../TourSteps/misionStep';

const radioGroupStyles = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
};


const Page1Content = ({ setFormMision, setShowNextButton, showNextButton, stepBack }) => {
  const [dias, setDias] = useState(0);

  let steps = MisionItemsPage1
  const formik = useFormik({
    initialValues: {
      nombre: '',
      descripcion: '',
      fechaInicial: '',
      fechaFinal: '',
      dias: '',
      image: false,
      semanas: ''
    },
    validationSchema: Yup.object({
      nombre: Yup.string().max(255).matches(
        /^[a-zA-Z0-9 ;:'@""€#!@$#%^&*()_+\-=\[\]{}]+$/,
        'El nombre de la misión contiene caracteres no permitidos'
      ).required('El nombre de la misión es requerida'),
      descripcion: Yup.string().max(255).required('La descripcion es requerida'),
      fechaInicial: Yup.string().max(255).required('La fecha inicial es requerida'),
      fechaFinal: Yup.string().max(255).required('La fecha final es requerida'),
      // dias: Yup.required('por favor seleccione una cantidad días valido'),
      semanas: Yup.number().min(1, 'La semana final debe ser mayor a la semana inicial').required('por favor llene los campos de fecha inicial y fecha final')
    }),
  });

  const fechasSetter = (value, field) => {
    formik.setFieldValue(field, value ? value.format('YYYY-MM-DD') : '');

  }


  const semanaSetter = () => {
    if (formik.values.fechaInicial && formik.values.fechaFinal) {
      let inicio = new Date(formik.values.fechaInicial)
      let final = new Date(formik.values.fechaFinal)
      const diferencia = final - inicio;
      setDias(diferencia / (1000 * 60 * 60 * 24));
      formik.values.semanas = Math.ceil(diferencia / (1000 * 60 * 60 * 24 * 7))

    }

  }
  useEffect(() => {
    semanaSetter();
  }, [formik.values.fechaFinal, formik.values.fechaInicial])
  useEffect(() => {
    if (stepBack > 0) {
      const mision = JSON.parse(localStorage.getItem('misionItem'));
      if (mision) {
        formik.resetForm({ values: mision });
      }
    }
  }, []);
  const handleShowNextButton = async (e) => {

    const user = DecryptUser();

    let response = await formik.validateForm();

    if (Object.keys(response).length === 0) {
      let nombre = formik.values.nombre;
      let descripcion = formik.values.descripcion;
      let image = formik.values.image == true ? '1' : '0';
      let dias = formik.values.dias;
      let semanas = formik.values.semanas;
      let Obligatorio = false;
      let fechaInicial = formik.values.fechaInicial
      let fechaFinal = formik.values.fechaFinal
      // let userId = localStorage.getItem(user)
      await setFormMision(prevState => ({ ...prevState, 'nombre': nombre, 'descripcion': descripcion, 'image': image, 'dias': dias, 'Obligatorio': Obligatorio, 'semanas': semanas, 'fechaInicial': fechaInicial, 'fechaFinal': fechaFinal, 'userId': user.id }))
      setShowNextButton(true)
    }
  };

  return (

    <>
      <Typography
        sx={{ m: 1 }}
        variant="h4"
      >
        Misión
      </Typography>
      <Tour steps={steps} />
      <form onSubmit={formik.handleSubmit}>

          <TextField
          data-tour-step-mision-page1="paso-1"
            id='nombre'
            key='nombre'
            error={Boolean(formik.touched.nombre && formik.errors.nombre)}
            fullWidth
            helperText={formik.touched.nombre && formik.errors.nombre}
            label="Nombre de Misión"
            margin="normal"
            name="nombre"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.nombre}
            variant="outlined"
          />

        <TextField
          data-tour-step-mision-page1="paso-2"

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
        <LocalizationProvider dateAdapter={AdapterDayjs} >
          <Grid container spacing={2} sx={{ paddingTop: '10px' }} >
            <Grid item xs={12} sm={6}>
              <DatePicker
          data-tour-step-mision-page1="paso-3"

                label="Fecha Inicial"
                value={formik.values.fechaInicial}
                onChange={(value) => fechasSetter(value, 'fechaInicial')}
                renderInput={(params) => (
                  <TextField
                    sx={{ width: '100%' }}
                    {...params}
                    error={Boolean(formik.touched.fechaInicial && formik.errors.fechaInicial)}
                    helperText={formik.touched.fechaInicial && formik.errors.fechaInicial}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <DatePicker
          data-tour-step-mision-page1="paso-4"

                label="Fecha De fin"
                value={formik.values.fechaFinal}
                onChange={(value) => fechasSetter(value, 'fechaFinal')}
                renderInput={(params) => (
                  <TextField
                    sx={{ width: '100%' }}
                    {...params}
                    error={Boolean(formik.touched.fechaFinal && formik.errors.fechaFinal)}
                    helperText={formik.touched.fechaFinal && formik.errors.fechaFinal}
                  />
                )}
              />
            </Grid>
          </Grid>
        </LocalizationProvider>

        <TextField
        data-tour-step-mision-page1="paso-5"
          error={Boolean(formik.touched.semanas && formik.errors.semanas)}
          fullWidth
          helperText={formik.touched.semanas && formik.errors.semanas}
          label="Número de semanas"
          margin="normal"
          name="semanas"
          onBlur={formik.handleBlur}
          onChange={formik.handleChange}
          value={formik.values.semanas}
          variant="outlined"
          disabled
        />

        <Checkbox
        data-tour-step-mision-page1="paso-6"
          {...formik.getFieldProps('image')}
          className='MuiCheckbox-colorPrimary'
          name='image'
          checked={formik.values.image} // Asegura que el checkbox refleje el estado de Formik
          onChange={(event) => {
            formik.setFieldValue('image', event.target.checked); // Establece el valor del checkbox como true o false
          }}
        />Esta misión contiene imagenes?

        <br /><br />
        {!showNextButton && (

          <Button
        data-tour-step-mision-page1="paso-7"

            onClick={async () => {
              let response = await formik.validateForm(); // valida todos los campos
              if (Object.keys(response).length === 0) {
                handleShowNextButton();
              }
            }}
            type='submit'
            variant='contained'
            color='success'>
            <SaveIcon /> Guardar
          </Button>
        )}
      </form>
    </>
  )
}

export default Page1Content;