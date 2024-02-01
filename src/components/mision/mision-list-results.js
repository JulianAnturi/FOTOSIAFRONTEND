import { useState, axios, useEffect } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import PropTypes from 'prop-types';
import { format } from 'date-fns';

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

export const MisionesListResults = ({ misiones, ...rest }) => {
  const [selectedMisionesIds, setSelectedMisionesIds] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);
  const [mision, setMision] = useState([]);


  useEffect(() => {
    async function fetchData() {
      const response = await fetch('http://127.0.0.1:8000/api/misiones');
      const data = await response.json();

      setMision(data);
      console.log(mision);
      console.log(data);

    }

    fetchData();



  }, [])


  const handleSelectAll = (event) => {
    let newSelectedMisionesIds;

    if (event.target.checked) {
      newSelectedMisionesIds = misiones.map((mision) => mision.id);
    } else {
      newSelectedMisionesIds = [];
    }

    setSelectedMisionesIds(newSelectedMisionesIds);
  };

  const handleSelectOne = (event, id) => {
    const selectedIndex = selectedMisionesIds.indexOf(id);
    let newSelectedMisionesIds = [];

    if (selectedIndex === -1) {
      newSelectedMisionesIds = newSelectedMisionesIds.concat(selectedMisionesIds, id);
    } else if (selectedIndex === 0) {
      newSelectedMisionesIds = newSelectedMisionesIds.concat(selectedMisionesIds.slice(1));
    } else if (selectedIndex === selectedMisionesIds.length - 1) {
      newSelectedMisionesIds = newSelectedMisionesIds.concat(selectedMisionesIds.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelectedMisionesIds = newSelectedMisionesIds.concat(
        selectedMisionesIds.slice(0, selectedIndex),
        selectedMisionesIds.slice(selectedIndex + 1)
      );
    }

    setSelectedMisionesIds(newSelectedMisionesIds);
  };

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
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  Nombre
                </TableCell>

               
                <TableCell>
                  Estado
                </TableCell>
                <TableCell>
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
                    {item.estado == 1? 'activo':'inactivo'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </PerfectScrollbar>
      <TablePagination
        component="div"
        count={misiones.length}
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
