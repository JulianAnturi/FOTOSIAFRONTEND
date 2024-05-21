import { useState, useEffect, use } from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import Alerta from '../alert';
import CardContent from '@mui/material/CardContent';
import InfoIcon from '@mui/icons-material/Info';
import { Box, Card, Table, TableBody, TableCell, TableHead, TableRow, Typography, Button, CardActionArea, CardActions, TextField } from '@mui/material';
import Modal from '@mui/material/Modal';
import formatStatus from '../../utils/formatStatus';
import DeleteIcon from '@mui/icons-material/Delete';
import { useRouter } from 'next/router';
import CancelIcon from '@mui/icons-material/Cancel';
import MyPagination from '../pagination';
import Axios from '../../config/axios';
import { LastPage } from '@mui/icons-material';
import AlertDialog from '../Helpers/AlertDialog';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';


export const Results2 = ({ endpoint, tableHead, tableBody, modalKeys, modalValues, setPage, setLimit, page, limit, data, setData, subtitle, paginacion, setPaginacion, searchItem, state, startDate, endDate }) => {
  const router = useRouter();

  const [refresh, setRefresh] = useState(0)
  const [limite, setLimite] = useState(0);
  const [columns, setColumns] = useState([]);
  const [buttonComplete, setButtonComplete] = useState();
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState({});
  const [totalPages, setTotalPages] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [numberOfColumns, setNumberOfColumns] = useState(0);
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

  useEffect(() => {
    setColumns(tableBody)
    setNumberOfColumns(tableHead.length)

  }, []);
  useEffect(() => {
    if (limit != limite) {
      setPage(1);
      setLimite(limit);
    }
    async function fetchData() {

      const response = await Axios.get(`${endpoint}?page=${page}&limit=${limit}&value=${searchItem}&state=${state}&startDate=${startDate}&endDate=${endDate}`);
      const data = response.data

      /*       if (state === undefined || state === null || state === '' || state === ' ' ||
              startDate === undefined || startDate === null || startDate === '' || startDate === ' ' ||
              endDate === undefined || endDate === null || endDate === '' || endDate === ' ') {
              setData(data.data);
            } else {
              setData(data.data);
            } */
      setData(data.data);
      setTotalPages(data.last_page);
      setPaginacion({
        currentPage: data.current_page,
        nextPageUrl: data.next_page,
        LastPage: data.last_page,
        prevPage: data.prev_page
      });
    }
    fetchData();
  }, [page, limit, searchItem, state, startDate, endDate, refresh]);
  useEffect(() => {
    RenderTableBody();
  }, [data])

  const handleOpen = (item) => {
    setItem(item);
    setOpen(true);
    let state = parseInt(item.estado);
    state !== 3
      ? setButtonComplete(false)
      : setButtonComplete(current => true);
  };

  /**
   * 
   * @param {int} id identificador del recurso.
   * @param {int} opcion operacion de cambio de estado 1= activar, 2= inactivar, 3= sin completar, 4 eliminar.
   */
  const deleteItem = async (id, opcion) => {
    try {

      const response = await Axios.delete(`${endpoint}/${id}/${opcion}`);
      setMessage(response.data.mensaje)
      setRefresh(refresh + 1);
    } catch (e) {
      console.error(e);
      setError('ups! parece que algo ha salido mal');
    }
  }

  const handleLimitChange = async (event) => {
    setLimit(event.target.value);
  };

  const handlePageChange = (e) => {
    setPage(e);
  };

  const RenderTableBody = () => {
    return (

      <TableBody>
        {data && data.length > 0 && data.map(item => (
          <TableRow key={item.id}>
            {columns.map(column => {
              return (
                <TableCell key={item.id + column}>
                  {column === 'estadoId' || column == 'estado'
                    ? formatStatus(item[column]) : item[column]}
                </TableCell>
              )
            })}
            <TableCell>
              <Box display="flex" justifyContent="space-around" alignItems="center">
                <Button
                  color="primary"
                  size='small'
                  variant="contained"
                  onClick={() => handleOpen(item)}
                >
                  <InfoIcon /> Detalles
                </Button>
                <AlertDialog
                  color="error"
                  actionButton="Eliminar"
                  title={'Estás seguro que deseas eliminar el registro de ' + subtitle + '?'}
                  handleAction={() => deleteItem(item.id, 4)}
                  icon={<DeleteIcon />}
                />
                {/*            <Button
                  color="error"
                  variant="contained"
                  onClick={() => deleteItem(item.id, 4)}
                >
                  <DeleteIcon />
                  Eliminar
                </Button> */}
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
        <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />

        <PerfectScrollbar>
          <Box sx={{ overflowX: 'auto' }}>
            <Table sx={{ minWidth: 800 }}>
              <TableHead sx={{ textTransform: 'capitalize' }} >
                <TableRow >
                  {tableHead.map(item => {
                    return (
                      <TableCell key={item} sx={{ backgroundColor: '#ffffff' }} >
                        <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>{item}</Typography>
                      </TableCell>
                    )
                  })}
                </TableRow>
              </TableHead>
              {Array.isArray(data) && data.length > 0 ? (
                <RenderTableBody />
              ) : (
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={numberOfColumns}>No hay coincidencias</TableCell>
                  </TableRow>
                </TableBody>
              )}
            </Table>
          </Box>
        </PerfectScrollbar>

        <MyPagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          setLimit={setLimit}
          limit={limit}
        />
      </Card>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Card sx={{ position: 'relative' }} variant="outlined">
            <CardActionArea>
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  <h4>{item[mappedArrays[0].value]} </h4>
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
              {(item.estado ==  1 || item.estado ==  3 ) &&
              <AlertDialog
              color="error"
              actionButton="Desactivar"
              title={'Estás seguro que deseas desactivar el registro de ' + subtitle+'?'}
              handleAction={() => deleteItem(item.id, 2)}
              icon={<DoDisturbOnIcon />}
              />
            }
              {/*               <Button
                color="error"
                variant="contained"
                onClick={() => deleteItem(item.id, 2)}
              >
                <DeleteIcon />
                Inactivar
              </Button> */}

              <Button size="small" variant='text' color="error" onClick={handleClose} sx={{
                position: 'absolute',
                top: 8, // Ajusta según necesites
                right: 8, // Ajusta según necesites
                zIndex: 1, // Asegura que esté sobre otros elementos si es necesario
              }}>
                <CancelIcon />
              </Button>
            </CardActions>
          </Card>
        </Box>
      </Modal>
    </>
  );
};