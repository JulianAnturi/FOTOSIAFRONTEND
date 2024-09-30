import Head from 'next/head';
import { Box, Card, Container, Grid, TextField } from '@mui/material';
import { Budget } from '../components/dashboard/budget';
import { LatestOrders } from '../components/dashboard/latest-orders';
import { LatestProducts } from '../components/dashboard/latest-products';
import { Sales } from '../components/dashboard/sales';
import { TasksProgress } from '../components/dashboard/tasks-progress';
import { TotalCustomers } from '../components/dashboard/total-customers';
import { TotalProfit } from '../components/dashboard/total-profit';
import { TrafficByDevice } from '../components/dashboard/traffic-by-device';
import { DashboardLayout } from '../components/dashboard-layout';
import { useState, useEffect } from 'react';
import Axios from '../config/axios';
import { DecryptData, EncryptData } from '../config/Crypt';
import { FiltersDate } from '../components/dashboard/FiltersDate';
import Tour from '../components/Tour';
import { DashboardItems } from '../components/TourSteps/dashboardStep';
const Page = () => {

  const [fetche, SetFetche] = useState(0);
  const [misionesTotales, setMisionesTotales] = useState(0);
  const [imagenesProcesadas, setImagenesProcesadas] = useState(0);
  const [misionesActivas, setMisionesActivas] = useState(0);
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [semanasFotosProcesadas, setSemanasFotosProcesadas] = useState(0);
  const [ultimasEtiquetas, setultimasEtiquetas] = useState([]);
  const [cumplimiento, setCumplimiento] = useState([]);
  const [uPTabla, setUPTabla] = useState([]);
  let steps = DashboardItems


  const getStartOfMonth = () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return startOfMonth.toISOString().slice(0, 10); // Formato: YYYY-MM-DD
  };
  const getEndOfMonth = () => {
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return endOfMonth.toISOString().slice(0, 10); // Formato: YYYY-MM-DD
  };

  const [startDate, setStartDate] = useState(getStartOfMonth());
  const [endDate, setEndDate] = useState(getEndOfMonth());


  useEffect(() => {
    const fetchData = async () => {

      let item = localStorage.getItem('user');
      const user = JSON.parse(DecryptData(item));
      const res = await Axios.get(`dashboard/${user.empresa.empresaIdCeluweb}?start=${startDate}&end=${endDate}`);
      setMisionesTotales(res.data.mision.misionestotales);
      setImagenesProcesadas(res.data.imagenesProcesadas)
      setMisionesActivas(res.data.mision.misionesactivas)
      setTotalUsuarios(res.data.totalUsuarios)
      setSemanasFotosProcesadas(res.data.semanasFotosProcesadas.original.images)
      setultimasEtiquetas(res.data.ultimasEtiquetas)
      setCumplimiento(res.data.cumplimiento);
      setUPTabla(res.data.uPTabla);

    }
    fetchData();
  }, [startDate, endDate]);

  useEffect(() => {

  }, [misionesTotales]);

  return (
    <>
      <Head>
        <title>
          Dashboard
        </title>
      </Head>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8
        }}
      >
        <Tour steps={steps} />
        <Container maxWidth={false}>
          <Grid
            item
            mb={3}
          >
            <Card sx={{ py: '20px' }} data-tour-step="paso-1">
              <FiltersDate startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
            </Card>
          </Grid>
          <Grid
            container
            spacing={3}
          >
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
              data-tour-step="paso-2"
            >
              <Budget imagenesProcesadas={imagenesProcesadas} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
              data-tour-step="paso-3"
            >
              <TotalCustomers misionesTotales={misionesTotales} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
              data-tour-step="paso-4"
            >
              <TasksProgress misionesActivas={misionesActivas} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
              data-tour-step="paso-5"
            >
              <TotalProfit totalUsuarios={totalUsuarios} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              xs={12}
              md={12}
              lg={12}
              xl={6}
              data-tour-step="paso-6"
            >
              <Sales semanasFotosProcesadas={semanasFotosProcesadas} />
            </Grid>
            <Grid
              item
              xs={12}
              md={6}
              lg={6}
              xl={6}
              data-tour-step="paso-7"
            >
              <TrafficByDevice cumplimiento={cumplimiento} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              xl={3}
              xs={12}
              data-tour-step="paso-8"
            >
              <LatestProducts ultimasEtiquetas={ultimasEtiquetas} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              lg={12}
              md={12}
              xl={9}
              xs={12}
              data-tour-step="paso-9"
            >
              <LatestOrders uPTabla={uPTabla} />
            </Grid>
          </Grid>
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
