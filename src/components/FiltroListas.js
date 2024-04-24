import Grid from '@mui/material/Unstable_Grid2'; // Asumo que esta importación es correcta
import * as React from 'react';
import { Card } from '@mui/material';
import { SearchBar } from './SearchBar';
import { Button } from '@mui/material';
import { useState } from 'react';
import { API } from '../config/links';
import TextField from '@mui/material';
/**
 * 
 * este componente esta pensado para usarse en elementos que esten dentro de listas como tablas 
 * @param {object, array} data este el objeto que se quiere filtrar 
 * @param {string} campo este es el campo de la lista que se quiere filtrar ej: nombre, id, etc. 
 * @param {label} label este es el titulo del filtro 
 *  
 * @returns {chidren} chidren, se debe meter un elemento children que se va a iterar para el filtrado.
 */
export const FiltroListas = ({data, label }) => {
  const [filtro, setFiltro] = useState('');
  // Manejador para actualizar el estado del filtro cada vez que el usuario escribe algo
  const handleFiltroChange = (event) => {
    setFiltro(event.target.value);
  };

  // Filtra las etiquetas basándose en el texto del filtro
  const datosFiltrados = etiquetas.filter((data,campo) =>
    data[campo].toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <>
      <TextField
        label={label}
        variant="outlined"
        value={filtro}
        onChange={handleFiltroChange}
        sx={{ mb: 2 }} // Añade un margen abajo para separarlo de la lista de etiquetas
      />
      {datosFiltrados && datosFiltrados.length > 0 && (
        datosFiltrados.map((item) => (
          <div key={item.id}>
            {children}
            {<FormControlLabel sx={{ textTransform: 'capitalize' }}
              control={
                <Checkbox
                  checked={etiquetasSeleccionadas.includes(item.id)}
                  onChange={handleCheckboxChange}
                  name={`etiqueta${item.id}`}
                  value={item.id}
                />
              }
              label={item.nombre}
            />}

          </div>
        ))
      )}
    </>
  );
}
