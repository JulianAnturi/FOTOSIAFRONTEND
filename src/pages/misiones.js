import Head from 'next/head';
import { Box, Container } from '@mui/material';
// import { CustomerListResults } from '../components/customer/customer-list-results';
import { MisionesListResults } from '../components/mision/mision-list-results';
import { Toolbar } from '../components/Toolbar';
import { DashboardLayout } from '../components/dashboard-layout';

const Page = () => (
  <>
    <Head>
      <title>
        Misiones | Material Kit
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
          title="Misiones"
          subtitle="misión"
          urlButton="/misiones-create"  />
        <Box sx={{ mt: 3 }}>
          <MisionesListResults  />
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
