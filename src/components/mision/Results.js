import { useState, axios, useEffect } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import PropTypes from 'prop-types';
import { fetchServer } from '../../utils/FetchServer';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import {
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Button,
  dividerClasses
} from '@mui/material';
import Modal from '@mui/material/Modal';

function formatStatus(estadoId) {
  if (estadoId == 1) {
    return 'Activo';
  }

  return 'Inactivo';
}


export const Results = ({ urlFetch, tableHead, tableBody, modalKeys,modalValues }) => {
  const [selectedMisionesIds, setSelectedMisionesIds] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);
  const [mision, setMision] = useState([]);
  const [columns, setColumns] = useState([]);
  const [fetched, setFetched] = useState(false);
  const [message, setMessage] = useState('');
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState({});

  const updatedmodalKeys = modalKeys.filter(heading => heading !== "Acciones");
  const mappedArrays = updatedmodalKeys.map((heading, index) => {

    return {
      [heading]: modalValues[index]
    };

  });


  const handleOpen = (item) => {
    setItem(item);
    setOpen(true);
    console.log('item: ', item)
  };
  const handleClose = () => setOpen(false);
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
  };

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(urlFetch);
      const data = await response.json();
      if (data) { setFetched(true) }

      setMision(data);
      setColumns(tableBody)
    }
    if (fetched == false) { fetchData(); }
    mision.map(item => {
      columns.map(column => {
        console.log(item[column])
      })

    }
    )

  }, [mision, fetched])
  const deleteItem = async (id) => {
    try {

      const response = await fetchServer('DELETE', `${urlFetch}/${id}`)

      console.log(response.mensaje)
      setMessage(response.mensaje)
      setTimeout(() => {
        setMessage('')
      }, 5000)
    } catch (error) {
      console.error('Hubo un error al eliminar la empresa:', error);
    }
  }

  const handleLimitChange = (event) => {
    setLimit(event.target.value);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  return (
    <Card >
      <PerfectScrollbar>
        <Box sx={{ minWidth: 1050 }}>
          {message && <Stack sx={{ width: '100%' }} spacing={2}>
            <Alert variant="outlined" severity="success">
              {message}
            </Alert></Stack>}
        `  <Table>
            <TableHead>
              <TableRow>
                {tableHead.map(item => (
                  <TableCell key={item}>
                    {item}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {mision.map(item => (

                <TableRow key={item.id}>

                  {columns.map(column => {
                    return (

                      <TableCell key={item.id + column}>
                        {column === 'estadoId'
                          ? formatStatus(item[column])
                          : item[column]}
                      </TableCell>
                    )
                  })}
                  <TableCell>
                    <Box display="flex" justifyContent="center" alignItems="center">
                      <Button
                        color="primary"
                        fullWidth
                        variant="text"
                        onClick={() => handleOpen(item)}
                      >
                        detalles
                      </Button>
                      <Button
                        color="error"
                        fullWidth
                        variant="text"
                        onClick={() => deleteItem(item.id)}
                      >
                        eliminar
                      </Button>
                    </Box>
                  </TableCell>

                </TableRow>
              ))}
            </TableBody>
          </Table>`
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
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div>

            {mappedArrays.map(obj => {
              const key = Object.keys(obj)[0];
              const value = obj[key];

              return (
                <div key={key}>
                  {console.log(key, ' key')}
                  {console.log(value, ' value')}
                  {key} : {value === 'estadoId' ? formatStatus(item[value]) : item[value]}
                </div>
              );
            })}
          </div>



        </Box>
      </Modal>
    </Card>
  );
};


Results.propTypes = {
  misiones: PropTypes.array.isRequired
};
