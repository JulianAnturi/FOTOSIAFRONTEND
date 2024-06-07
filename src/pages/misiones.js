import Head from 'next/head';
import { Box, Container } from '@mui/material';
import { Toolbar2 } from '../components/Toolbar2';
import { DashboardLayout } from '../components/dashboard-layout';
import { Results2 } from '../components/mision/Results2';
import { useState, useEffect } from 'react';
import { MisionItems } from '../components/TourSteps/misionStep';
import Tour from '../components/Tour';

const titulo = 'Misiones';
const tituloSingular = 'misión';
const tableHead = ["Nombre", "estado", "Acciones"]
const tableBody = ["nombre", "estado"]
const modalKeys = ["Nombre", "Descripción", "Fecha inicial", "Fecha final", "Semanas", "Estado"]
const modalValues = ["nombre", "descripcion", "fechaInicial", "fechaFinal", "semanas", "estado"]

const Page = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [data, setData] = useState([]);
  const [searchItem, setSearchItem] = useState('');
  const [state, setState] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [fetche, SetFetche] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  let steps = MisionItems

  const [paginacion, setPaginacion] = useState({
    currentPage: 1,
    lastPage: 1,
    nextPageUrl: null,
    prevPageUrl: null,
  });

  return (
    <>
      <Head>
        <title>
          {titulo}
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
        <Container maxWidth={false} >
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
            setSearchQuery={setSearchQuery}
            searchQuery={searchQuery}
            setData={setData}
          />
          <Box sx={{ mt: 3 }} data-tour-step-mision="paso-3">
            <Results2
              subtitle={tituloSingular}
              endpoint={titulo.toLocaleLowerCase()}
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
              setSearchQuery={setSearchQuery}
              searchQuery={searchQuery}
            />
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
