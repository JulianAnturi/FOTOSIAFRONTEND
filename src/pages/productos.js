import Head from 'next/head';
import { Box, Container } from '@mui/material';
import { Toolbar } from '../components/Toolbar';
import { DashboardLayout } from '../components/dashboard-layout';
import { Results } from '../components/mision/Results';
import { useState } from 'react';


const tableHead = ['nombre','cod_producto'];
const tableBody = ['nombre','cod_producto'];
const modalKeys = ['nombre','cod_producto'];
const modalValues = ['nombre','cod_producto'];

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
            title="Productos"
            subtitle="Productos"
            urlButton="/productos-create" />
          <Box sx={{ mt: 3 }}>
            <Results
              endpoint='productos'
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
