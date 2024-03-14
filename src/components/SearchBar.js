import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { handleBreakpoints } from '@mui/system';


export function SearchBar({ url, data }) {
  const [searchArray, SetSearchArray] = useState([]);
  const [fetched, SetFetched] = useState(false);
  const [value, SetValue] = useState(null);


  const handleValues = (event, newValue) => {
    SetValue(newValue);
    let id_ms = newValue.misionId
    localStorage.setItem("id_ms", id_ms)
  };

  const [options, setOptions] = useState([]);
  useEffect(() => {
    const fetchData = async (url) => {
      const response = await axios.get(url)
      console.log(response);
      const array = response.data;

      const newArray = array.map(obj => {
        return { [data]: obj[data] }
      })
      setOptions(newArray);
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
      getOptionLabel={(option) => option[data]}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label={data} />}
    />
  );
}


