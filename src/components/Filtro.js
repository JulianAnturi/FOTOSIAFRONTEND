import Grid from '@mui/material/Unstable_Grid2'; // Asumo que esta importación es correcta
import * as React from 'react';
import { Card } from '@mui/material';
import { SearchBar } from './SearchBar';
import { Button } from '@mui/material';
import { useState } from 'react';
import { API } from '../config/links';

/**
 * 
 * @param {useState} setFeche se configura con el id para solo traer dicho elemento
 * @param {string} url es la url del endpoint, omitiendo la url del dominio 
 * @param {data} data es el campo que se quiere filtrar. ej: nombre, id, etc. 
 *  
 * @returns 
 */
export const Filtro = ({ SetFetche,url,label,data }) => {

console.log(data);
  return (
    <Card sx={{ padding: '20px' }}>
      <Grid container spacing={2}>
        <Grid container spacing={1} item xs={12} md={8}>
          <Grid item xs={12} sm={6}>
            <SearchBar url={API + url} data={data} id="id" SetFetche={SetFetche} label={label} />
          </Grid>
        </Grid>
      </Grid>
    </Card>
  );
}
