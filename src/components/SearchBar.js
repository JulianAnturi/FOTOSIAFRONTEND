import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { useEffect, useState } from 'react';
import Axios from '../config/axios';


export function SearchBar({ disabled, url, data, id, SetFetche, label }) {
  const [searchArray, SetSearchArray] = useState([]);
  const [value, SetValue] = useState(null);

  const handleValues = (event, newValue) => {
    if (newValue) {
      SetValue(newValue);
      SetFetche(newValue.id);
    } else {
      // Si newValue es null, establecer el valor en cero
      SetValue(null);
      SetFetche(0);
    }
  };

  const [options, setOptions] = useState([]);

  // useEffect(() => {
  //   const fetchData = async (url) => {
  //     const response = await Axios.get(url)
  //     const array = response.data;

  //     const transformedData = array?.length ? array.map(obj => ({
  //       id: obj[id],
  //       name: obj[data],
  //     })) : [];

  //     setOptions(transformedData);
  //   }
  //   fetchData(url)

  // }, [])

  useEffect(() => {
    const fetchData = async (url) => {
      try {
        const response = await Axios.get(url);
        let array = response.data;

        // Verificar si los datos están en response.data.data
        if (array.data) {
          array = array.data;
        }
        // Transformar y eliminar duplicados, y manejar valores nulos
        const transformedData = array?.length
          ? Array.from(new Set(array.map(obj => JSON.stringify({
            id: obj[id] ?? '',
            name: obj[data] ?? 'No se tiene registro',
          }))))
            .map(str => JSON.parse(str))
          : [];

        setOptions(transformedData);
      } catch (error) {
        console.error("Error fetching filtros: ", error);
      }
    };

    fetchData(url);
  }, [url, id, data]);

  return (
    <Autocomplete
      disabled={disabled}
      title='Selecciona una mision'
      disablePortal
      id="combo-box-demo"
      options={options}
      value={value}
      onChange={handleValues}
      getOptionLabel={(option) => option.name} // Usamos el nombre como la etiqueta a mostrar
      sx={{ width: '100%' }}
      renderInput={(params) => <TextField {...params} label={label} />}
    />
  );
}


