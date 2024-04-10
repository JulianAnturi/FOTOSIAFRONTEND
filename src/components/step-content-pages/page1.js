import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { Button, Typography, TextField, RadioGroup, FormControlLabel, Radio, Checkbox } from '@mui/material';
import { Formik, useFormik } from 'formik';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import SendIcon from '@mui/icons-material/Send';

const radioGroupStyles = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
};


const radioValues = ['todos', 2, 5, 8, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
const Page1Content = ({ setFormMision, setShowNextButton, message, showNextButton, setMessage, stepBack }) => {
  const [dias, setDias] = useState(0);
  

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
      nombre: Yup.string().max(255).required('El nombre de la misión es requerida'),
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
    // console.log(formik.values);
    if (formik.values.fechaInicial && formik.values.fechaFinal) {
      let inicio = new Date(formik.values.fechaInicial)
      let final = new Date(formik.values.fechaFinal)
      const diferencia = final - inicio;
      setDias(diferencia / (1000*60*60*24)); 
      formik.values.semanas = Math.ceil(diferencia / (1000 * 60 * 60 * 24 * 7))

    }

  }
  useEffect(()=>{
    semanaSetter();
  },[formik.values.fechaFinal, formik.values.fechaInicial])
  console.log(formik.values);
  useEffect(() => {
    if (stepBack > 0) {
      const mision = JSON.parse(localStorage.getItem('misionItem'));
      if (mision) {
        formik.resetForm({ values: mision });
      }
    }
  }, []);
  const handleShowNextButton = async (e) => {
    const user = JSON.parse(localStorage.getItem('user'));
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

  return <div>
    <Typography
      sx={{ m: 1 }}
      variant="h4"
    >
      Misión
    </Typography>
    <form onSubmit={formik.handleSubmit}>
      <TextField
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
        disabled
      />

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label="Fecha Inicial"
          value={formik.values.fechaInicial}
          onChange={(value) => fechasSetter(value, 'fechaInicial')}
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
          onChange={(value) => fechasSetter(value, 'fechaFinal')}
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
        {radioValues.map((value) => {

          if(value == 'todos'){
            
            return (
              <FormControlLabel
                key={value}
                value={String(dias)} // Convertir a string para asegurar compatibilidad
                control={<Radio />}
                label={value}
              />
            )
          }
          return (
            <FormControlLabel
              key={value}
              value={String(value)} // Convertir a string para asegurar compatibilidad
              control={<Radio />}
              label={value}
            />
          )
        })}
      </RadioGroup>

      <Checkbox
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
          onClick={async () => {
            let response = await formik.validateForm(); // valida todos los campos
            if (Object.keys(response).length === 0) {
              handleShowNextButton();
            }
          }}
          type='submit'
          variant='contained'
          color='success'>
          <SendIcon /> Guardar
        </Button>
      )}
    </form>

  </div>
}

export default Page1Content;