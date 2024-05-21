import Head from 'next/head';
import { Box, Card, Container } from '@mui/material';
import { DashboardLayout } from '../components/dashboard-layout';
import { ImagenCard } from '../components/ImagenCard';
import { Filtro } from '../components/Filtro';
import { useState } from 'react';

const Page = () => {
  const [fetche, SetFetche] = useState(0);
  return (
    <>
      <Head>
        <title>
          Imagenes
        </title>
      </Head>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8
        }}
      >
        <Container maxWidth={false}>
          <Filtro url="misiones-imagenes" data="nombre" fetche={fetche} SetFetche={SetFetche} label="Selecciona una misión"/>
          <br />
          <ImagenCard fetche={fetche}/>
        </Container>
      </Box>
    </>
  )
};

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
