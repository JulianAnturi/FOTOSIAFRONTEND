import { useState, axios, useEffect } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import PropTypes from 'prop-types';
import { format } from 'date-fns';
import { API } from '../../config/links';
import {
  Avatar,
  Box,
  Card,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography
} from '@mui/material';
import { getInitials } from '../../utils/get-initials';

export const MisionesListResults = ({ ...rest }) => {
  const [selectedMisionesIds, setSelectedMisionesIds] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);
  const [mision, setMision] = useState([]);


  useEffect(() => {
    async function fetchData() {
      const response = await fetch(`${API}misiones`);
      const data = await response.json();

      setMision(data);
      console.log(mision);
      console.log(data);

    }
    fetchData();
  }, [])

  const handleLimitChange = (event) => {
    setLimit(event.target.value);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  return (
    <Card {...rest}>
      <PerfectScrollbar>
        <Box sx={{ minWidth: 1050 }}>
          <Table className="striped-table">
            <TableHead>
              <TableRow>
                <TableCell>
                  Nombre
                </TableCell>
                <TableCell>
                  Estado
                </TableCell>
                <TableCell>
                  Acciones
                </TableCell>
                <TableCell>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mision.map(item => (
                <TableRow key={item.id}>
                  <TableCell>
                    {item.nombre}
                  </TableCell>
                  <TableCell>
                    {item.estado == 1 ? 'activo' : 'inactivo'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </PerfectScrollbar>
      <TablePagination
        component="div"
        count={mision.length}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleLimitChange}
        page={page}
        rowsPerPage={limit}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Card>
  );
};

MisionesListResults.propTypes = {
  misiones: PropTypes.array.isRequired
};
