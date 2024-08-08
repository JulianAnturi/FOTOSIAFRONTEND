import Head from 'next/head';
import { Box, Button, Card, Container, FormControlLabel, Menu, SvgIcon, Switch, TextField, Typography } from '@mui/material';
import FormSwitch from '../components/forms/Switch';
import { DashboardLayout } from '../components/dashboard-layout';
import { ImagenCard } from '../components/ImagenCard';
import { useState } from 'react';
import { Grid, useMediaQuery, Select, MenuItem } from '@mui/material';
import { theme } from '../theme';
import { FiltersDate } from '../components/dashboard/FiltersDate';
import { SearchBar } from '../components/SearchBar';
import Tour from '../components/Tour';
import { ImageItems } from '../components/TourSteps/imagenesStep';
import { DecryptUser } from '../config/Crypt';
// import { pt } from 'date-fns/locale';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';

const Page = () => {

  const isMd = useMediaQuery(theme.breakpoints.up('md'));
  let steps = ImageItems
  const user = DecryptUser();
  const empresaId = user.empresaId

  const [fetche, SetFetche] = useState(0);
  const [favoriteFilter, setFavoriteFilter] = useState(0);
  const [activate, setActivate] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  let urlimagesfilters = `image-cards?mision=${fetche}&limit=1000000&celuwebId=${user.empresa.empresaIdCeluweb}`
  const [complies, setComplies] = useState('');
  const [compliesOcr, setCompliesOcr] = useState('');
  const [fetcheCodBodega, SetFetcheCodBodega] = useState('');
  const [fetcheClienteId, SetFetcheClienteId] = useState('');
  const [fetcheVendedorId, SetFetcheVendedorId] = useState('');
  const [fetcheNombreBodega, SetFetcheNombreBodega] = useState('');
  const [fetcheNombreCliente, SetFetcheNombreCliente] = useState('');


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

  const handleSwitchOcrChange = (event) => {
    const isChecked = event.target.checked;
    const value = isChecked ? '&ocr=1' : '';
    setCompliesOcr(value); // Asumiendo que compliesOcr es una cadena en el estado
  };

  const DeleteFilters = (event) => {
    setComplies('');
    setActivate(false);
    setCompliesOcr('');
    SetFetcheCodBodega('');
    SetFetcheClienteId('');
    SetFetcheVendedorId('');
    SetFetcheNombreBodega('');
    SetFetcheNombreCliente('');
    setEndDate(getEndOfMonth());
    setStartDate(getStartOfMonth());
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

              <Grid item >
                <Button variant="contained" color="primary" onClick={handleMenuOpen}>
                  Desplegar filtros <SvgIcon component={KeyboardArrowDownIcon} inheritViewBox />
                </Button>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                  <MenuItem sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    flexDirection: 'column',
                    pt: '10px',
                  }}>
                  <Typography>Rango de fecha</Typography>
                    <FiltersDate disabled={fetche === 0} sx={{ display: 'flex', justifyContent: 'center', pt: '10px' }} justify={isMd ? 0 : 1} startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
                  </MenuItem>
                  {/* <MenuItem>
                    <SearchBar disabled={fetche === 0} url={urlimagesfilters} data="codBodega" id="codBodega" SetFetche={SetFetcheNombreBodega} label="Selecciona un codigo de bodega" />
                  </MenuItem> */}
                  <MenuItem>
                    <SearchBar disabled={fetche === 0} url={urlimagesfilters} data="vendedorId" id="vendedorId" SetFetche={SetFetcheVendedorId} label={fetcheVendedorId === '' || fetcheVendedorId === 0 ? "Selecciona un vendedorId" : fetcheVendedorId} />
                  </MenuItem>
                  <MenuItem>
                    <SearchBar disabled={fetche === 0} url={urlimagesfilters} data="nombreCliente" id="nombreCliente" SetFetche={SetFetcheNombreCliente} label={fetcheNombreCliente === ''|fetcheNombreCliente === 0 ? "Selecciona un nombre de cliente" : fetcheNombreCliente}/>
                  </MenuItem>
                  <MenuItem>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={activate}
                          onChange={(e) => setActivate(e.target.checked)}
                          disabled={false}
                        />
                      }
                      label="Favoritos"
                    />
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
                  <MenuItem>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={compliesOcr === '&ocr=1'}
                          onChange={handleSwitchOcrChange}
                          name="compliesSwitch"
                          color="primary"
                        />
                      }
                      label="Filtras solo OCR"
                    />
                  </MenuItem>
                  <MenuItem>
                    <Button variant="contained" fullWidth color="primary" onClick={DeleteFilters}>
                      Resetear filtros<SvgIcon component={RotateLeftIcon} inheritViewBox />
                    </Button>
                  </MenuItem>
                </Menu>
              </Grid>
            </Grid>
          </Card>

          <Box sx={{ marginTop: 4 }}>
            <ImagenCard compliesOcr={compliesOcr} fetcheCodBodega={fetcheCodBodega} fetcheNombreCliente={fetcheNombreCliente} fetcheClienteId={fetcheClienteId} fetcheVendedorId={fetcheVendedorId} fetcheNombreBodega={fetcheNombreBodega} fetche={fetche} activate={activate} startDate={startDate} endDate={endDate} complies={complies} />
          </Box>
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
