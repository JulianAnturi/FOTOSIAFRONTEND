import Head from 'next/head';
import { Box, Container, Grid } from '@mui/material';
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
const Page = () => {
  const [fetche, SetFetche] = useState(0);
  const [misionesTotales, setMisionesTotales] = useState(0);
  const [imagenesProcesadas, setImagenesProcesadas] = useState(0);
  const [misionesPorcentaje, setMisionesPorcentaje] = useState(0);
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [semanasFotosProcesadas, setSemanasFotosProcesadas] = useState(0);
  const [ultimasEtiquetas, setultimasEtiquetas] = useState([]);
  const [cumplimiento, setCumplimiento] = useState([]);
  const [uPTabla, setUPTabla] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const user = JSON.parse(localStorage.getItem('user'))
      // ${user.empresaId}
      const res = await Axios.get(`dashboard/${user.empresaId}`);
      setMisionesTotales(res.data.mision.misionestotales);
      console.log(res);
      setImagenesProcesadas(res.data.imagenesProcesadas)
      setMisionesPorcentaje(res.data.mision.misionesPorcentaje)
      setTotalUsuarios(res.data.totalUsuarios)
      setSemanasFotosProcesadas(res.data.semanasFotosProcesadas)
      setultimasEtiquetas(res.data.ultimasEtiquetas)
      setCumplimiento(res.data.cumplimiento); 
      setUPTabla(res.data.uPTabla);

      /*setData(res.data.data);
            setCurrentPage(res.data.current_page)
            setTotalPages(res.data.last_page) */
    }
    fetchData();
  }, []);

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
        <Container maxWidth={false}>
          <Grid
            container
            spacing={3}
          >
            <Grid
              item
              lg={3}
              sm={6}
              xl={3}
              xs={12}
            >
              <Budget imagenesProcesadas={imagenesProcesadas} />
            </Grid>
            <Grid
              item
              xl={3}
              lg={3}
              sm={6}
              xs={12}
            >
              <TotalCustomers misionesTotales={misionesTotales} />
            </Grid>
            <Grid
              item
              xl={3}
              lg={3}
              sm={6}
              xs={12}
            >
              <TasksProgress misionesPorcentaje={misionesPorcentaje} />
            </Grid>
            <Grid
              item
              xl={3}
              lg={3}
              sm={6}
              xs={12}
            >
              <TotalProfit totalUsuarios={totalUsuarios} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              lg={8}
              md={12}
              xl={9}
              xs={12}
            >
              <Sales semanasFotosProcesadas={semanasFotosProcesadas} />
            </Grid>
            <Grid
              item
              lg={4}
              md={6}
              xl={3}
              xs={12}
            >
              <TrafficByDevice cumplimiento={cumplimiento}  sx={{ height: '100%' }} />

            </Grid>
            <Grid
              item
              lg={4}
              md={6}
              xl={3}
              xs={12}
            >
              <LatestProducts ultimasEtiquetas={ultimasEtiquetas} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              lg={8}
              md={12}
              xl={9}
              xs={12}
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
