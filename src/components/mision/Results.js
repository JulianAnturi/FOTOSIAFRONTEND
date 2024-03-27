import { useState, useEffect, use } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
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
import { useRouter } from 'next/router';
import { width } from '@mui/system';
import CancelIcon from '@mui/icons-material/Cancel';
import MyPagination from '../pagination';

export const Results = ({ urlFetch, tableHead, tableBody, modalKeys, modalValues, setPage, setLimit, page, limit }) => {
  const router = useRouter();

  const [limite, setLimite] = useState(0);
  const [mision, setMision] = useState([]);
  const [columns, setColumns] = useState([]);
  const [buttonComplete, setButtonComplete] = useState();
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState({});
  const [totalPages, setTotalPages] = useState({});
  let message = '';
  const mappedArrays = modalKeys.map((key, index) => {
    return { key, value: modalValues[index] };
  });

  const handleClose = () => setOpen(false);
  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    maxWith: '80%',
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: 2,
    borderStyle: 0,
    minWidth: 420,
  };

  useEffect(()=>{
    setColumns(tableBody)
  },[]);

    useEffect(() => {
      if(limit != limite){
        setPage(1);
        setLimite(limit);
      }
      async function fetchData() {

          const response = await axios.get(`${urlFetch}?page=${page}&limit=${limit}`);
          const data = await response.data
          setMision(data.data);
          setTotalPages(data.last_page);
      }
      fetchData();
    }, [ page, limit]);

  useEffect(() => {

    RenderTableBody();
  }, [mision])


  const handleOpen = (item) => {
    setItem(item);
    setOpen(true);
    let state = parseInt(item.estado);
    state !== 3
      ? setButtonComplete(false)
      : setButtonComplete(current => true);
  };

  const deleteItem = async (id) => {
    const response = await fetchServer('DELETE', `${urlFetch}/${id}`)
    message = response.mensaje
  }

  const handleLimitChange = async (event) => {
    setLimit(event.target.value);
    // const res = await axios.get(`http://127.0.0.1:8000/api/misiones?page=${page}&limit=${event.target.value}`);
    /* setData(res.data.data);
    setCurrentPage(res.data.current_page)
    setTotalPages(res.data.last_page) */
  };

  const handlePageChange = (e) => {
    setPage(e);

  };

  const RenderTableBody = () => {
    return (
      <TableBody>
        {mision && mision.map(item => (
          <TableRow key={item.id}>
            {columns.map(column => {
              return (
                <TableCell key={item.id + column}>
                  {column === 'estadoId' || column == 'estado'
                    ? formatStatus(item[column])                    : item[column]}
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
          
    )
  }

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
              <TableHead >
                <TableRow >
                  {tableHead.map(item => (
                    <TableCell key={item} sx={{ color: 'white', backgroundColor: '#ffffff' }} >
                      {item}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              {mision.length > 0 &&
              <RenderTableBody />
              }
            </Table>
          </Box>
        </PerfectScrollbar>
{/*         <TablePagination
          component="div"
          count={totalPages * 3} // Asumiendo que la API devuelve 3 misiones por página
          page={page}
          onPageChange={handlePageChange}
          rowsPerPage={limit}
          rowsPerPageOptions={[]} 
          labelRowsPerPage="Filas por página"
          />  */}
          <MyPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          setLimit = {setLimit}
          limit = {limit}
           />
      {/*     component="div"
          //10 of 10 total paginas 
          count={totalPages}
          //cambia la pagina 
          onPageChange={handlePageChange}
          //limite
          onRowsPerPageChange={handleLimitChange}
          page={page + 1}
          // page="1"
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25]}
           */}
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
                  <h4>{item[mappedArrays[0].value]}</h4>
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
              {buttonComplete && (
                <Button size="small" variant='contained' color="primary" onClick={() => {
                  router.push({
                    pathname: '/misiones-create',
                    query: { item: JSON.stringify(item) }, // Pasando el item como una cadena de consulta
                  })
                }}>
                  Terminar Misión
                </Button>
              )}
              <Button size="small" variant='text' color="error" onClick={handleClose}>
                <CancelIcon />
              </Button>

            </CardActions>
          </Card>
        </Box>
      </Modal>
    </>
  );
};