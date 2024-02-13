import Head from 'next/head';
import { Box, Container } from '@mui/material';
// import { CustomerListResults } from '../components/customer/customer-list-results';

import { Toolbar } from '../components/Toolbar';
import { DashboardLayout } from '../components/dashboard-layout';
import { Results } from '../components/mision/results';


const tableHead = ["Nombre","descripcion","Estado", "Acciones"] 
const tableBody = ["nombre","descripcion", "estadoId"] 
const modalKeys =["Nombre","descripcion","Estado"]
const modalValues =["nombre","descripcion","estadoId"]

// console.log(tableBody)

const Page = () => (
  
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
            urlFetch="http://127.0.0.1:8000/api/modelos"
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
