import Head from 'next/head';
import { Box, Container } from '@mui/material';
// import { CustomerListResults } from '../components/customer/customer-list-results';

import { Toolbar } from '../components/Toolbar';
import { DashboardLayout } from '../components/dashboard-layout';
import { Results } from '../components/mision/results';


const tableHead = ["Nombre", "Acciones"] 
const tableBody = ["nombre"] 
const modalKeys =["Nombre","producto","modelo","Estado"]
const modalValues =["nombre","productoId","modeloId","estadoId"]

// console.log(tableBody)

const Page = () => (
  
  <>
    <Head>
      <title>
        Etiquetas | Material Kit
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
          title="Etiquetas"
          subtitle="Etiquetas"
          urlButton="/etiquetas-create" />
        <Box sx={{ mt: 3 }}>
          <Results
            title='Empresa'
            urlFetch="http://127.0.0.1:8000/api/etiquetas"
            tableHead={tableHead}
            modalKeys={modalKeys}
            tableBody={tableBody}
            modalValues={modalValues}
          />
        </Box>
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
