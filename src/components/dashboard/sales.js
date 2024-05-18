import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

export const Sales = ({ props, semanasFotosProcesadas }) => {

  const getMonthAndDay = (dateString) => {
    const date = new Date(dateString);
    const monthNames = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const month = monthNames[date.getMonth()];
    const day = date.getDate();
    return `${month} ${day}`;
  };

  // Transformación del array
  const transformedData = Array.isArray(semanasFotosProcesadas) ? semanasFotosProcesadas.map(image => ({
    name: getMonthAndDay(image.fechaProcesado),
    cantidad: image.cantidad
  })) : [];

  const totalCantidad = Array.isArray(semanasFotosProcesadas)
  ? semanasFotosProcesadas.reduce((total, item) => total + item.cantidad, 0)
  : 0;

  return (
    <Card sx={{ height: '100%' }} {...props}>
      <CardContent>
        <Typography variant="h6" component="div" sx={{mb: 6}}>
          Imagenes procesadas día a día | Total = {totalCantidad}
        </Typography>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart
              data={transformedData}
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
