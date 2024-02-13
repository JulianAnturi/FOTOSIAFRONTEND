import * as Yup from 'yup';
import * as React from 'react';
import { Button, Typography, TextField, RadioGroup, FormControlLabel, Radio, Checkbox } from '@mui/material';
import {  useFormik } from 'formik';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { useState } from 'react';


const radioGroupStyles = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
};

const radioValues = [2, 5, 8, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75];

const  Page1Content =({formMision, setFormMision,setShowNextButton,ShowNextButton})=> {



    const formik = useFormik({
      initialValues: {
        nombre: '',
        descripcion: '',
        fechaInicial: null,
        fechaFinal: null,
        dias: null,
        image: 0,
        semanas: ''
      },
      validationSchema: Yup.object({
        nombre: Yup.string().max(255).required('El nombre de la misión es requerida'),
        descripcion: Yup.string().max(255).required('La descripcion es requerida'),
        fechaInicial: Yup.string().max(255).required('La fecha inicial es requerida'),
        fechaFinal: Yup.string().max(255).required('La fecha final es requerida'),
        dias: Yup.string().max(255).required('por favor seleccione una cantidad días valido'),
        semanas: Yup.number().min(1, 'El valor mínimo es 1').required('por favor seleccione una cantidad de semanas valida')
      }),


    });
    const handleShowNextButton = async (e) => {

      /*  const formattedFechaInicial = dayjs(formik.values.fechaInicial).toISOString();
       const formattedFechaFinal = dayjs(formik.values.fechaFinal).toISOString(); */
      const dataToSend = {
        ...formik.values,
        /*    fechaInicial: formattedFechaInicial,
           fechaFinal: formattedFechaFinal, */
      };
      // console.log(dataToSend)
      let nombre = formik.values.nombre;
      let descripcion = formik.values.descripcion;
      let image = formik.values.image == true ? '1' : '0';
      let dias = formik.values.dias;
      let semanas = formik.values.semanas;
      let Obligatorio = false;
      let fechaInicial = formik.values.fechaInicial
      let fechaFinal = formik.values.fechaFinal

      setFormMision(prevState => ({ ...prevState, 'nombre': nombre, 'descripcion': descripcion, 'image': image, 'dias': dias, 'Obligatorio': Obligatorio, 'semanas': semanas, 'fechaInicial': fechaInicial, 'fechaFinal': fechaFinal, 'userId': 1, 'estado': 2 }))
      // setFormMision(prevState => ({ ...prevState, userId::11, estado:2, Obligatorio: null   }))
      setTimeout(() => { console.log('formMision: ', formMision) }, 5000)
      /*
            //  console.log(response);


            console.log(formattedFechaInicial)
            */
      setShowNextButton(true)
      //  try {

      /*   e.preventDefault();
        const response = await fetch('http://127.0.0.1:8000/api/misiones', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify(
            {

            }
          )

        });
        const content = await response.json();
        console.log(response);

         if (response.status !== 200) {
          // setErrores(Object.values(content.errors).flat());
        } else {
          Router
            .push('/empresas')
            .catch(console.error);
        }
      } catch (error) {
        console.log(error)
        throw error
      } */
    };

    return <div>
      <Typography
        sx={{ m: 1 }}
        variant="h4"
      >
        Misión
      </Typography>

      <TextField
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
      />


      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label="Fecha Inicial"
          value={formik.values.fechaInicial}
          onChange={(value) => formik.setFieldValue('fechaInicial', value ? value.format('YYYY-MM-DD') : '')}
          renderInput={(params) => (
            <TextField
              {...params}
              error={Boolean(formik.touched.fechaInicial && formik.errors.fechaInicial)}
              helperText={formik.touched.fechaInicial && formik.errors.fechaInicial}
            />
          )}
        />

        <DatePicker
          label="Fecha De fin"
          value={formik.values.fechaFinal}
          onChange={(value) => formik.setFieldValue('fechaFinal', value ? value.format('YYYY-MM-DD') : '')}
          renderInput={(params) => (
            <TextField
              {...params}
              error={Boolean(formik.touched.fechaFinal && formik.errors.fechaFinal)}
              helperText={formik.touched.fechaFinal && formik.errors.fechaFinal}
            />
          )}
        />
      </LocalizationProvider>


      <h2>Dias activos</h2>
      <RadioGroup
        name="dias"
        value={formik.values.dias}
        onChange={(e) => formik.setFieldValue('dias', e.target.value)}
        style={radioGroupStyles}
      >
        {radioValues.map((value) => (
          <FormControlLabel
            key={value}
            value={String(value)} // Convertir a string para asegurar compatibilidad
            control={<Radio />}
            label={value}
          />
        ))}
      </RadioGroup>

      <Checkbox
        {...formik.getFieldProps('image')} // Esto maneja onChange y checked basado en el estado de Formik
        className='MuiCheckbox-colorPrimary'
        name='image'
        checked={formik.values.image} // Asegura que el checkbox refleje el estado de Formik
      /> Esta misión contiene imagenes?

      <br />
      <Button onClick={handleShowNextButton}>
        enviar
      </Button>


    </div>
  }

  export default Page1Content;