import Head from 'next/head';
import { Box, Card, Container } from '@mui/material';
import FormSwitch from '../components/forms/Switch';
import { DashboardLayout } from '../components/dashboard-layout';
import { ImagenCard } from '../components/ImagenCard';
import { useState } from 'react';
import { Grid, useMediaQuery } from '@mui/material';
import { theme } from '../theme';
import { FiltersDate } from '../components/dashboard/FiltersDate';
import { SearchBar } from '../components/SearchBar';
import Tour from '../components/Tour';
import { ImageItems } from '../components/TourSteps/imagenesStep';
import { DecryptUser } from '../config/Crypt';


const Page = () => {

  const isMd = useMediaQuery(theme.breakpoints.up('md'));
  let steps = ImageItems
const user = DecryptUser();
const empresaId = user.empresaId

  const [fetche, SetFetche] = useState(0);
  const [favoriteFilter, setFavoriteFilter] = useState(0);
  const [activate, setActivate] = useState(false);

  const getStartOfMonth = () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return startOfMonth.toISOString().slice(0, 10); // Formato: YYYY-MM-DD
  };
  const getEndOfMonth = () => {
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return endOfMonth.toISOString().slice(0, 10); // Formato: YYYY-MM-DD
  };

  const [startDate, setStartDate] = useState(getStartOfMonth());
  const [endDate, setEndDate] = useState(getEndOfMonth());

  const fnfull = () => {
    setActivate(!activate);
  }

  return (
    <>
      <Head>
        <title>
          Imagenes
        </title>
      </Head>
      <Tour steps={steps} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8
        }}
      >
        <Container maxWidth={false}>
          <Card sx={{ padding: '20px' }}>

            <Grid container spacing={2}>
              <Grid container spacing={1} item xs={12} md={12}>
                <Grid item xs={12} sm={8} md={3} data-tour-step-img="paso-1">
                  {/* <Filtro url="misiones-imagenes" data="nombre" fetche={fetche} SetFetche={SetFetche} label="Selecciona una misión" /> */}
                  <SearchBar url={`misiones-imagenes/${empresaId}`} data="nombre" id="id" SetFetche={SetFetche} label="Selecciona una misión" />
                </Grid>
                <Grid bgcolor item xs={4} sm={2} md={2} sx={{ paddingLeft: '20px', paddingTop: '20px' }}>
                  <FormSwitch clickFunction={fnfull} label="favoritos" setActivate={setActivate} activate={activate} />
                </Grid>
                <Grid item xs={12} sm={12} md={7} data-tour-step-img="paso-2">
                  <FiltersDate justify={isMd ? 0 : 1} startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
                </Grid>
              </Grid>
            </Grid>
          </Card>

          <br />
          <ImagenCard fetche={fetche} activate={activate} startDate={startDate} endDate={endDate} />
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
