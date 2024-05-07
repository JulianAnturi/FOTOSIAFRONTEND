import { format } from 'date-fns';
import { v4 as uuid } from 'uuid';
import PerfectScrollbar from 'react-perfect-scrollbar';
import formatVeredict from '../../utils/formatVeredict';
import {
  Box,
  Button,
  Card,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography
} from '@mui/material';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import { SeverityPill } from '../severity-pill';

const orders = [
  {
    id: uuid(),
    ref: 'CDD1049',
    amount: 30.5,
    customer: {
      name: 'Ekaterina Tankova'
    },
    createdAt: 1555016400000,
    status: 'pending'
  },
  {
    id: uuid(),
    ref: 'CDD1048',
    amount: 25.1,
    customer: {
      name: 'Cao Yu'
    },
    createdAt: 1555016400000,
    status: 'delivered'
  },
  {
    id: uuid(),
    ref: 'CDD1047',
    amount: 10.99,
    customer: {
      name: 'Alexa Richardson'
    },
    createdAt: 1554930000000,
    status: 'refunded'
  },
  {
    id: uuid(),
    ref: 'CDD1046',
    amount: 96.43,
    customer: {
      name: 'Anje Keizer'
    },
    createdAt: 1554757200000,
    status: 'pending'
  },
  {
    id: uuid(),
    ref: 'CDD1045',
    amount: 32.54,
    customer: {
      name: 'Clarke Gillebert'
    },
    createdAt: 1554670800000,
    status: 'delivered'
  },
  {
    id: uuid(),
    ref: 'CDD1044',
    amount: 16.76,
    customer: {
      name: 'Adam Denisov'
    },
    createdAt: 1554670800000,
    status: 'delivered'
  }
];

export const LatestOrders = ({ uPTabla, props }) => {
  // const uPTabla = props.uPTabla;
  return (
    <Card {...props}>
      <CardHeader title="Últimos procesamientos" />
      <PerfectScrollbar>
        <Box sx={{ minWidth: 800 }}>
          <Table >
            <TableHead sx={{ textTransform: 'capitalize' }}>
              <TableRow>
                <TableCell sx={{ textTransform: 'capitalize', backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Fecha</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff', textTransform: 'capitalize' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Nombre Misión</Typography>
                </TableCell>
                <TableCell sortDirection="desc" sx={{ backgroundColor: '#ffffff', textTransform: 'capitalize' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}> Veredicto</Typography>
                </TableCell>
                <TableCell sx={{ backgroundColor: '#ffffff' }}>
                  <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>Usuario</Typography>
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
                    {uPTabla.updatedAt}
                  </TableCell>
                  <TableCell>
                    {uPTabla.mision}
                  </TableCell>
                  <TableCell>
                  {formatVeredict(uPTabla.veredicto,uPTabla.procesado)}
                  </TableCell>
                    <TableCell>
                      {uPTabla.usuario}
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