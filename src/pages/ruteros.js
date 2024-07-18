import Head from 'next/head';
import { Box, Container } from '@mui/material';

import { DashboardLayout } from '../components/dashboard-layout';
import { useState } from 'react';
import { Results2 } from '../components/mision/Results2';
import { Toolbar2 } from '../components/Toolbar2';
import Tour from '../components/Tour';
import { UsuarioItems } from '../components/TourSteps/usuariosStep';

const titulo = 'Ruteros';
const tituloSingular = 'rutero';

const tableHead = ['# Usuario', '# Cliente', 'Dia visita', 'Orden', 'fecha','Acciones']
const tableBody = ['codigoUsuario', 'codigoCliente', 'diaVisita', 'orden', 'fecha'];

const modalKeys = ['# Usuario', '# Cliente', 'Dia visita', 'Orden', 'fecha','Acciones']
const modalValues = ['codigoUsuario', 'codigoCliente', 'diaVisita', 'orden', 'fecha'];


const Page = () => {
  const [page, setPage] = useState(1);
  const [searchItem, setSearchItem] = useState('');
  const [state, setState] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  let steps = UsuarioItems

  const [paginacion, setPaginacion] = useState({
    currentPage: 1,
    lastPage: 1,
    nextPageUrl: null,
    prevPageUrl: null,
  });
  const [data, setData] = useState({});
  const [limit, setLimit] = useState(5);
  return (

    <>
      <Head>
        <title>
          Ruteros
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
          <Toolbar2
            searchItem={searchItem}
            setSearchItem={setSearchItem}
            title={titulo}
            subtitle={tituloSingular}
            urlButton={'/' + titulo.toLocaleLowerCase() + '-create'}
            state={state}
            setState={setState}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
          />
          <Box sx={{ mt: 3 }} data-tour-step-user="paso-3">
            <Results2
            subtitle='rutero'
              endpoint='ruteros'
              tableHead={tableHead}
              tableBody={tableBody}
              modalKeys={modalKeys}
              modalValues={modalValues}
              setPage={setPage}
              page={page}
              limit={limit}
              setLimit={setLimit}
              setData={setData}
              data={data}
              paginacion={paginacion}
              setPaginacion={setPaginacion}
              searchItem={searchItem}
              state={state}
              startDate={startDate}
              endDate={endDate}
            />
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
