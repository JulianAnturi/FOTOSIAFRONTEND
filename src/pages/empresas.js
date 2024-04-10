import Head from 'next/head';
import { Box, Container } from '@mui/material';
import { Toolbar } from '../components/Toolbar';
import { DashboardLayout } from '../components/dashboard-layout';
import { Results } from '../components/mision/Results';
import { useState } from 'react';


const tableHead = ["Nit", "Nombre", "Web", "Estado", "Acciones"]
const tableBody = ["Nit", "nombre", "web", "estadoId"]
const modalKeys = ["Nombre", "Nit", "Web", "Estado"]
const modalValues = ["nombre", "Nit", "web", "estadoId"]

const Page = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  return (

    <>
      <Head>
        <title>
          Empresas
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
          <Toolbar
            title="Empresas"
            subtitle="Empresas"
            urlButton="/empresas-create" />
          <Box sx={{ mt: 3 }}>
            <Results
              endpoint='empresas'
              tableHead={tableHead}
              tableBody={tableBody}
              modalKeys={modalKeys}
              modalValues={modalValues}
              setPage={setPage}
              page={page}
              limit={limit}
              setLimit={setLimit}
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
