import Head from 'next/head';
import { DashboardLayout } from '../components/dashboard-layout';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography
} from '@mui/material';
import CustomizedSteppers from '../components/step-content';
import { useRouter } from 'next/router';

const Page = (step) => {
  const router = useRouter();
  let misionCreated = null;
  let paso = 0
  if (router.query.item) {
    const item = router.query.item ? JSON.parse(router.query.item) : null;
    if(item !== null){
      localStorage.setItem('misionItem', JSON.stringify(item));
    }
    misionCreated = {'misionId': item.id, 'modeloId': item.modeloId};
    paso = item.paso
  }

  return (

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
              {<CustomizedSteppers activeStep={paso} mision={misionCreated} ></CustomizedSteppers>}
            </CardContent>
          </Card>

        </Container>
      </Box>
    </>
  )

}

Page.getLayout = (page) => (
  <DashboardLayout>
    {page}
  </DashboardLayout>
);

export default Page;
