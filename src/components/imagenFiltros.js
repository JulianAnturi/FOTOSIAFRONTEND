import Grid from '@mui/material/Unstable_Grid2'; // Asumo que esta importación es correcta
import * as React from 'react';
import { Card } from '@mui/material';
import { SearchBar } from './SearchBar';
import { Button } from '@mui/material';
import { useState } from 'react';


export const ImagenFiltros = ({ fetche, SetFetche }) => {


  return (
    <Card sx={{ padding: '20px' }}>
      <Grid container spacing={2}>
        <Grid container spacing={1} item xs={12} md={8}>
          <Grid item xs={12} sm={6}>
            <SearchBar url='http://127.0.0.1:8000/api/misiones' data="nombre" id="id" SetFetche={SetFetche} />
          </Grid>
          {/* <Grid item xs={12} sm={6}>
          <SearchBar url='http://127.0.0.1:8000/api/misiones' data="id"  />
        </Grid> */}
        </Grid>
        {/* <Grid container spacing={1} item xs={12} md={4} alignItems="center" justifyContent="center">
        <Grid item xs={6} sm={4} md={6} lg={5}>
          <Button color='primary' variant='contained'>Cumple</Button>
        </Grid>
        <Grid item xs={6} sm={4} md={6} lg={5}>
          <Button color='error' variant='contained'>No cumple</Button>
        </Grid>
      </Grid> */}
      </Grid>
    </Card>
  );
}
