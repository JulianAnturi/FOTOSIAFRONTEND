import Head from 'next/head';
import { Box, Card, Container } from '@mui/material';
import { DashboardLayout } from '../components/dashboard-layout';
import { ImagenCard } from '../components/imagenCard';
import { ImagenFiltros } from '../components/imagenFiltros';
const Page = () => (

  <>
    <Head>
      <title>
        Imagenes | Material Kit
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
          <ImagenFiltros/>
          <br/>
          <ImagenCard /> 
      </Container>
    </Box>
  </>
);

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
