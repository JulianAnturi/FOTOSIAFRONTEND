import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export const Sales = ({ props, semanasFotosProcesadas }) => {

  const totalCantidad = Array.isArray(semanasFotosProcesadas)
  ? semanasFotosProcesadas.reduce((total, item) => total + item.cantidad, 0)
  : 0;

  return (
    <Card sx={{ height: '100%' }} {...props}>
      <CardContent>
        <Typography variant="h6" component="div" sx={{mb: 6}}>
          Imágenes procesadas día a día | Total = {totalCantidad}
        </Typography>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart
              data={semanasFotosProcesadas}
              margin={{
                top: 10,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cantidad" stroke="#0033a1" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>

    </Card>
  );
};
