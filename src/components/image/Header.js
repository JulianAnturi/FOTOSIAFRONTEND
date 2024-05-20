// components/Header.js
import Head from 'next/head';
import { Card, Typography } from '@mui/material';
import img from '../../../public/static/images/logo/icoBit.png'

const HeaderImage = ({ title, id }) => {
  return (
    <>
    <Head>
      <title>{title}</title>
    </Head>
          <Card sx={{ margin: 3, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'solid 2px white', background: '#0033a1', borderRadius: 2 }}>
          <Typography style={{ color: 'white' }}>
            Detalles de imagen | Numero de imagen {id}
          </Typography>
          <img src={img.src} alt='logo-icon' style={{ width: '3%' }} />
        </Card>
    </>
  );
};

export default HeaderImage;
