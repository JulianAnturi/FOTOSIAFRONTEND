 import Head from 'next/head';
// import { CustomerListResults } from '../components/customer/customer-list-results';
import { MisionesListResults } from '../components/mision/mision-list-results';
import { MisionesListToolbar } from '../components/mision/mision-list-toolbar';
import { DashboardLayout } from '../components/dashboard-layout';
import {
  Box,
  Container,
  Button,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  SvgIcon, Typography
} from '@mui/material';
import CustomizedSteppers from '../components/step-content';
const Page = () => (
  <>
    <Head>
      <title>
        crear misiones | Material Kit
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
      <Typography
        sx={{ m: 1 }}
        variant="h4"
      >
        Crear Misión
      </Typography>
<Card>
  <CardContent>
    {<CustomizedSteppers activeStep={2} ></CustomizedSteppers>}
  </CardContent>
</Card>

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
