import { useState, useEffect } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import PropTypes from 'prop-types';
// import { fetchServer } from '../../utils/fetchServer';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { SeverityPill } from '../severity-pill';
import CardContent from '@mui/material/CardContent';
import InfoIcon from '@mui/icons-material/Info';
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
  CardActionArea, CardActions
} from '@mui/material';
import Modal from '@mui/material/Modal';
import axios from 'axios';
import fetchServer from '../../utils/FetchServer'
import formatStatus from '../../utils/formatStatus';
import DeleteIcon from '@mui/icons-material/Delete';
// import { url } from 'inspector';
/* function formatStatus(estadoId) {
  if (estadoId == 1) {
    return (<SeverityPill
      color={(estadoId == '1' && 'success')}
    > Activo
    </SeverityPill>);
  } else {
    return (<SeverityPill
      color={('error')}
    > inactivo
    </SeverityPill>);

  }

  return 'Inactivo';
} */


export const Results = ({ urlFetch, tableHead, tableBody, modalKeys, modalValues }) => {
  const [selectedMisionesIds, setSelectedMisionesIds] = useState([]);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(0);
  const [mision, setMision] = useState([]);
  const [columns, setColumns] = useState([]);
  const [fetched, setFetched] = useState(false);
  //const [message, setMessage] = useState('');
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState({});
  let message = '';

  const updatedmodalKeys = modalKeys.filter(heading => heading !== "Acciones");
  /*   const mappedArrays = updatedmodalKeys.map((heading, index) => {
  
      return {
        [heading]: modalValues[index]
      };
  
    }); */
  const mappedArrays = modalKeys.map((key, index) => {
    return { key, value: modalValues[index] };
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
    boxShadow: 24,
    p: 4,
    borderRadius: 2,
    borderStyle: 0
  };

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get(urlFetch);
      console.log(response.data);
      const data = await response.data
      if (data) { setFetched(true) }

      setMision(data);
      setColumns(tableBody)
    }
    if (fetched == false) { fetchData(); }
    mision.map(item => {
      columns.map(column => {
        // console.log(item[column])
      })

    }
    )

  }, [mision, fetched])
  const deleteItem = async (id) => {

    const response = await fetchServer('DELETE', `${urlFetch}/${id}`)

    message = response.mensaje
  }


  const handleLimitChange = (event) => {
    setLimit(event.target.value);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  return (
    <>
      <Card >
        <PerfectScrollbar>
          <Box sx={{ minWidth: 1050 }}>
            {message && <Stack sx={{ width: '100%' }} spacing={2}>
              <Alert variant="outlined" severity="success">
                {message}
              </Alert></Stack>}

              <Table>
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
                            {column === 'estadoId' || column == 'estado'
                              ? formatStatus(item[column])
                              : item[column]}
                          </TableCell>
                        )
                      })}
                      <TableCell>
                        <Box display="flex" justifyContent="space-around" alignItems="center">
                          <Button
                            color="primary"
                            variant="contained"
                            onClick={() => handleOpen(item)}
                          >
                            <InfoIcon /> Detalles
                          </Button>
                          <Button
                            color="error"
                            variant="contained"
                            onClick={() => deleteItem(item.id)}
                          >
                            <DeleteIcon />
                            eliminar
                          </Button>
                        </Box>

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
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Card variant="outlined">
            <CardActionArea>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  <h2>{item[mappedArrays[0].value]}</h2>
                </Typography>
                {mappedArrays.slice(1).map(({ key, value }) => {
                  const itemValue = key === "Estado" ? formatStatus(item[value]) : item[value];
                  return (
                    <Typography variant="body2" color="text.secondary" key={key}>
                      <b>  {key}:</b> {itemValue}
                    </Typography>
                  )
                })}
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Button size="small" color="error" onClick={handleClose}>
                cerrar
              </Button>
            </CardActions>
          </Card>
        </Box>
      </Modal>
    </>
  );
};


/* Results.propTypes = {
  misiones: PropTypes.array.isRequired
}; */
