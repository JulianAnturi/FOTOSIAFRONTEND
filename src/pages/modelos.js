import Head from 'next/head';
import { Box, Container } from '@mui/material';
// import { CustomerListResults } from '../components/customer/customer-list-results';

import { Toolbar } from '../components/Toolbar';
import { DashboardLayout } from '../components/dashboard-layout';
import { Results } from '../components/mision/results';
import { useState } from 'react';


const tableHead = ["Nombre", "descripcion", "Acciones"]
const tableBody = ["nombre", "descripcion"]
const modalKeys = ["Nombre", "descripcion",]
const modalValues = ["nombre", "descripcion",]

// console.log(tableBody)

const Page = () => {
  const [data, setData] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const urlFetch = `http://127.0.0.1:8000/api/modelos`;
  return (

    <>
      <Head>
        <title>
          Modelos | Material Kit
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
            title="Modelos"
            subtitle="Modelos"
            urlButton="/modelos-create" />
          <Box sx={{ mt: 3 }}>
            <Results
              title='Empresa'
              urlFetch={urlFetch}
              tableHead={tableHead}
              modalKeys={modalKeys}
              tableBody={tableBody}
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
  );
}
Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
