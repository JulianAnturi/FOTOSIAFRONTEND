import Grid from '@mui/material/Unstable_Grid2';
import * as React from 'react';
import { Card } from '@mui/material';
import { SearchBar } from './SearchBar';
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
export const Filtro = ({ SetFetche, url, label, data,setActivate,activate }) => {

  return (
            <SearchBar url={API + url} data={data} id="id" SetFetche={SetFetche} label={label} />
  );
}
