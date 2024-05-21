import React, { useState, useEffect } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { theme } from '../../theme';
import formatVeredict from '../../utils/formatVeredict';
import {
  Box,
  Card,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { useMediaQuery } from '@mui/material';

export const LatestOrders = ({ uPTabla, props }) => {

  const isXs = useMediaQuery(theme.breakpoints.down('xs'));

  return (
    <Card sx={{ height: '100%' }} {...props}>
      <CardHeader title="Últimos procesamientos" />
      <PerfectScrollbar>
        <Box sx={{ overflowX: 'auto' }}>
          <Table sx={{ minWidth: 800 }}>
            <TableHead sx={{ textTransform: 'capitalize' }}>
              <TableRow>
                <TableCell sx={{ textTransform: 'capitalize', backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Fecha</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff', textTransform: 'capitalize' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Nombre Misión</Typography>
                </TableCell>
                <TableCell sortDirection="desc" sx={{ backgroundColor: '#ffffff', textTransform: 'capitalize' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Veredicto</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>id usuario</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Usuario</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>id cliente</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>cliente</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>código bodega</Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {uPTabla.map((uPTabla) => (
                <TableRow
                  hover
                  key={uPTabla.id}
                >
                  <TableCell>
                    {uPTabla.updatedAt == null ? '' : uPTabla.updatedAt.slice(0, '-9')}
                  </TableCell>
                  <TableCell>
                    {uPTabla.mision}
                  </TableCell>
                  <TableCell>
                    {formatVeredict(uPTabla.veredicto, uPTabla.procesado)}
                  </TableCell>
                  <TableCell>
                    {uPTabla.userId}
                  </TableCell>
                  <TableCell>
                    {uPTabla.usuario}
                  </TableCell>
                  <TableCell>
                    {uPTabla.clienteId}
                  </TableCell>
                  <TableCell>
                    {uPTabla.nombreCliente}
                  </TableCell>
                  <TableCell>
                    {uPTabla.codBodega}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </PerfectScrollbar>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          p: 2
        }}
      >
      </Box>
    </Card>
  );
}
