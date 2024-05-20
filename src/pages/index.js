import Head from 'next/head';
import { Box, Container, Grid, TextField } from '@mui/material';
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
import { FiltersDate } from '../components/dashboard/FiltersDate';
// import { DecryptData } from '../config/Crypt';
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
      // const user = (DecryptData(localStorage.getItem('user')))

      // console.log(user);
      /*       const encrytedUser = 
            const uncrytedUser= AES.decrypt(encrytedUser, '12341234');
            const userValue = uncrytedUser.toString(Utf8);
            const user = JSON.parse(userValue); */
      const user = JSON.parse(localStorage.getItem('user'))

      // ${user.empresaId}
      const res = await Axios.get(`dashboard/${user.empresaId}?start=${startDate}&end=${endDate}`);
      // const res = await Axios.get(`dashboard/${user.empresaId}`);
      console.log(res);
      setMisionesTotales(res.data.mision.misionestotales);
      setImagenesProcesadas(res.data.imagenesProcesadas)
      setMisionesActivas(res.data.mision.misionesactivas)
      setTotalUsuarios(res.data.totalUsuarios)
      setSemanasFotosProcesadas(res.data.semanasFotosProcesadas.original.images)
      setultimasEtiquetas(res.data.ultimasEtiquetas)
      setCumplimiento(res.data.cumplimiento);
      setUPTabla(res.data.uPTabla);

      /*setData(res.data.data);
            setCurrentPage(res.data.current_page)
            setTotalPages(res.data.last_page) */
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
        <Container maxWidth={false}>
          <Grid
            item
            mb={3}
          >
            <FiltersDate startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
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
            >
              <Budget imagenesProcesadas={imagenesProcesadas} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
            >
              <TotalCustomers misionesTotales={misionesTotales} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
            >
              <TasksProgress misionesActivas={misionesActivas} />
            </Grid>
            <Grid
              item
              xs={12}
              sm={6}
              lg={3}
              xl={3}
            >
              <TotalProfit totalUsuarios={totalUsuarios} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              xs={12}
              md={12}
              lg={12}
              xl={6}
            >
              <Sales semanasFotosProcesadas={semanasFotosProcesadas} />
            </Grid>
            <Grid
              item
              xs={12}
              md={6}
              lg={6}
              xl={6}
            >
              <TrafficByDevice cumplimiento={cumplimiento} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              lg={6}
              md={6}
              xl={3}
              xs={12}
            >
              <LatestProducts ultimasEtiquetas={ultimasEtiquetas} sx={{ height: '100%' }} />
            </Grid>
            <Grid
              item
              lg={12}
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
