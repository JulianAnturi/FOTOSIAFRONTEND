import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { handleBreakpoints } from '@mui/system';


export function SearchBar({ url, data, id, SetFetche}) {
  const [searchArray, SetSearchArray] = useState([]);
  // const [fetched, SetFetched] = useState(false);
  const [value, SetValue] = useState(null);
  console.log(value);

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

  useEffect(() => {
    const fetchData = async (url) => {
      const response = await axios.get(url)
      const array = response.data;

      const transformedData = array.map(obj => {
        return { id: obj[id], name: obj[data] };
      });
      setOptions(transformedData);
    }
    fetchData(url)
    // if(response) {SetFetched(true);} else {fetchData(url)}
  }, [])

  return (
    <Autocomplete
      disablePortal
      id="combo-box-demo"
      options={options}
      value={value}
      onChange={handleValues}
      getOptionLabel={(option) => option.name} // Usamos el nombre como la etiqueta a mostrar
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Selecciona una misión" />}
    />

  );
}


