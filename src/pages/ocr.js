
import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import { useState } from 'react';
import { Box, Button, Card, Container, FormControlLabel, Grid, Menu, MenuItem, SvgIcon, Switch, useMediaQuery } from '@mui/material';
import { theme } from '../theme';
import { ImageItems } from '../components/TourSteps/imagenesStep';
import { DecryptUser } from '../config/Crypt';
import Tour from '../components/Tour';
import { SearchBar } from '../components/SearchBar';
import { FiltersDate } from '../components/dashboard/FiltersDate';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FormSwitch from '../components/forms/Switch';
import { ImagenCard } from '../components/ImagenCard';

const Page = () => {
  const isMd = useMediaQuery(theme.breakpoints.up('md'));
  let steps = ImageItems
  const user = DecryptUser();
  const empresaId = user.empresaId

  const [fetche, SetFetche] = useState(0);
  const [complies, setComplies] = useState('');
  const [favoriteFilter, setFavoriteFilter] = useState(0);
  const [activate, setActivate] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  let urlimagesfilters = `image-cards?mision=29&limit=10000000`
  const [fetcheCodBodega, SetFetcheCodBodega] = useState('');
  const [fetcheClienteId, SetFetcheClienteId] = useState('');
  const [fetcheVendedorId, SetFetcheVendedorId] = useState('');
  const [fetcheNombreBodega, SetFetcheNombreBodega] = useState('');
  const [fetcheNombreCliente, SetFetcheNombreCliente] = useState('');

  console.log(fetcheCodBodega, fetcheClienteId, fetcheVendedorId, fetcheNombreBodega, fetcheNombreCliente, fetche);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleCompliesChange = (e) => {
    setComplies(e.target.value);
  }

  const handleSwitchChange = (event) => {
    const value = event.target.checked ? '&complies=1' : '&complies=0';
    handleCompliesChange({ target: { value } });
  };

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
            <Grid container spacing={2} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Grid item xs={10} sm={9} md={4} xxl={3} data-tour-step-img="paso-1">
                <SearchBar url={`misiones-imagenes/${empresaId}`} data="nombre" id="id" SetFetche={SetFetche} label="Selecciona una misión" />
              </Grid>

              {/* <Grid item xs={12} sm={12} md={5} xxl={3} sx={{ marginBottom: '10px' }} >
                  <Select sx={{ width: '100%' }}
                    data-tour-step-general="paso-2-3"
                    margin="dense"
                    id="name"
                    value={complies}
                    onChange={handleCompliesChange}
                    displayEmpty
                    variant='outlined'
                  >
                    <MenuItem value=''>Filtro de cumplimiento</MenuItem>
                    <MenuItem value="&complies=1">Cumple</MenuItem>
                    <MenuItem value="&complies=0">No cumple </MenuItem>

                  </Select>
                </Grid>  */}

              <Grid item >
                <Button variant="contained" color="primary" onClick={handleMenuOpen} disabled={fetche === 0}>
                  Desplegar filtros <SvgIcon component={KeyboardArrowDownIcon} inheritViewBox />
                </Button>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                  <MenuItem>
                    <FiltersDate sx={{ display: 'flex', justifyContent: 'center', pt: '10px' }} justify={isMd ? 0 : 1} startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
                  </MenuItem>
                  <MenuItem>
                    <SearchBar url={urlimagesfilters} data="nombre" id="nombre" SetFetche={SetFetcheClienteId} label="Selecciona un clienteId" />
                  </MenuItem>
                  <MenuItem>
                    <SearchBar url={urlimagesfilters} data="codBodega" id="codBodega" SetFetche={SetFetcheCodBodega} label="Selecciona un codigo de bodega" />
                  </MenuItem>
                  <MenuItem>
                    <SearchBar url={urlimagesfilters} data="nombreCliente" id="nombreCliente" SetFetche={SetFetcheNombreCliente} label="Selecciona una nombre del cliente" />
                  </MenuItem>
                  <MenuItem>
                    <SearchBar url={urlimagesfilters} data="vendedorId" id="vendedorId" SetFetche={SetFetcheVendedorId} label="Selecciona un vendedorId" />
                  </MenuItem>
                  <MenuItem>
                    <SearchBar url={urlimagesfilters} data="nombreBodega" id="nombreBodega" SetFetche={SetFetcheNombreBodega} label="Selecciona un nombre de bodega" />
                  </MenuItem>
                  <MenuItem>
                    <FormSwitch clickFunction={fnfull} enabled={false} label="favoritos" setActivate={setActivate} activate={activate} />
                  </MenuItem>
                  <MenuItem>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={complies === '&complies=1'}
                          onChange={handleSwitchChange}
                          name="compliesSwitch"
                          color="primary"
                        />
                      }
                      label="No cumple / Cumple"
                    />
                  </MenuItem>
                </Menu>
              </Grid>
            </Grid>
          </Card>

          <Box sx={{ marginTop: 4 }}>
            <ImagenCard fetche={29} activate={activate} startDate={startDate} endDate={endDate} complies={complies} />
          </Box>
        </Container>
      </Box>
    </>
  );
}
Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
