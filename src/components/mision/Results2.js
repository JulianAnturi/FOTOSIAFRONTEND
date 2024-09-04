import EditIcon from '@mui/icons-material/Edit';
import { useState, useEffect } from 'react';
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
import AlertDialog from '../Helpers/AlertDialog';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';
import { DecryptUser } from '../../config/Crypt';

export const Results2 = ({ endpoint, tableHead, tableBody, modalKeys, modalValues, setPage, setLimit, page, limit, data, setData, subtitle, paginacion, setPaginacion, searchItem, state, startDate, endDate }) => {
  const router = useRouter();
  const [refresh, setRefresh] = useState(0);
  const [limite, setLimite] = useState(limit);
  const [columns, setColumns] = useState(tableBody);
  const [buttonComplete, setButtonComplete] = useState(false);
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState({});
  const [element, setElement] = useState({});
  const [totalPages, setTotalPages] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [numberOfColumns, setNumberOfColumns] = useState(tableHead.length);
  const [results, setResults] = useState([]);
  const mappedArrays = modalKeys.map((key, index) => {
    return { key, value: modalValues[index] };
  });
  const [change, setChange] = useState(false);
  const handleClose = () => { setChange(false); setOpen(false) };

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

    const fetchData = async () => {
      try {
        let enterprise = DecryptUser();

        const response = await Axios.get(`${endpoint}?page=${page}&limit=${limit}&value=${searchItem}&state=${state}&startDate=${startDate}&endDate=${endDate}&enterprise=${enterprise.empresa.id}`);
        setData(response.data.data);
        setTotalPages(response.data.last_page);
        setPaginacion({
          currentPage: response.data.current_page,
          nextPageUrl: response.data.next_page,
          lastPage: response.data.last_page,
          prevPage: response.data.prev_page,
        });
      } catch (e) {
        console.error(e);
        setError('Ups! Parece que algo ha salido mal.');
      }
    };

    fetchData();
  }, [endpoint, page, limit, searchItem, state, startDate, endDate, refresh]);

  const handleOpen = (item) => {
    setItem(item);
    setOpen(true);
    let itemState = parseInt(item.estado);
    setButtonComplete(itemState === 3);
  };

  const deleteItem = async (id, opcion) => {
    try {
      const response = await Axios.delete(`${endpoint}/${id}/${opcion}`);
      setMessage(response.data.mensaje);
      setRefresh(refresh + 1);
    } catch (e) {
      console.error(e);
      setError('Ups! Parece que algo ha salido mal.');
    }
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const RenderTableBody = () => (
    <TableBody>
      {data && data.length > 0 ? (
        data.map(item => (
          <TableRow key={item.id}>
            {columns.map(column => (
              <TableCell key={item.id + column}>
                {column === 'estadoId' || column === 'estado'
                  ? formatStatus(item[column])
                  : column === 'created_at'
                    ? new Intl.DateTimeFormat('es-ES', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false
                    }).format(new Date(item[column]))
                    : item[column]}
              </TableCell>
            ))}
            <TableCell>
              <Box display="flex" justifyContent="space-around" alignItems="center">
                {endpoint === 'logs' ? null :
                  < Button
                    color="primary"
                    variant="contained"
                    onClick={() => handleOpen(item)}
                  >
                    <InfoIcon /> Detalles
                  </Button>
                }
                <AlertDialog
                  color="error"
                  actionButton="Eliminar"
                  title={`¿Estás seguro que deseas eliminar el registro de ${subtitle}?`}
                  handleAction={() => deleteItem(item.id, 4)}
                  icon={<DeleteIcon />}
                />
                {endpoint === 'modelos' || endpoint === 'empresas' || endpoint != 'ocr' || endpoint === 'usuario' &&
                  <Button variant="contained" color="success" onClick={() => {
                    router.push({
                      pathname: `/${endpoint}-edit`,
                      query: { item: JSON.stringify(item) },
                    });
                  }}>
                    <EditIcon />
                    Editar
                  </Button>
                }

              </Box>
            </TableCell>
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={numberOfColumns}>No hay coincidencias</TableCell>
        </TableRow>
      )}
    </TableBody >
  );

  return (
    <>
      <Card>
        <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
        <PerfectScrollbar>
          <Box sx={{ overflowX: 'auto' }}>
            <Table sx={{ minWidth: 800 }}>
              <TableHead sx={{ textTransform: 'capitalize' }}>
                <TableRow>
                  {tableHead.map(item => (
                    <TableCell key={item} sx={{ backgroundColor: '#ffffff' }}>
                      <Typography variant="body2" sx={{ textTransform: 'capitalize' }}>{item}</Typography>
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <RenderTableBody />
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
                <br />
                <Typography gutterBottom variant="h5" component="div">
                  <h4>{item[mappedArrays[0].value]} </h4>
                </Typography>
                {change ? element.length > 0 ?
                  <Table>
                    <TableHead sx={{ backgroundColor: '#ffffff' }}>
                      <TableRow sx={{ backgroundColor: 'white !important' }}>
                        <TableCell sx={{ backgroundColor: '#ffffff' }}>Etiqueta</TableCell>
                        <TableCell sx={{ backgroundColor: '#ffffff' }}>Lógica</TableCell>
                        <TableCell sx={{ backgroundColor: '#ffffff' }} >Cantidad</TableCell>

                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {element.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{Object.values(item)[0]}</TableCell>
                          <TableCell>{Object.values(item)[1]}</TableCell>
                          <TableCell>{Object.values(item)[2]}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>



                  : 'cargando'

                  : endpoint === 'ocr' ? null
                    :
                    mappedArrays.slice(1).map(({ key, value }) => (
                      <Typography variant="body2" color="text.secondary" key={key}>
                        <p> <strong>{key}:</strong> {key === "Estado" ? formatStatus(item[value]) : item[value]}</p>
                      </Typography>
                    ))}

              </CardContent>
            </CardActionArea>
            <CardActions>
              {buttonComplete && (
                <Button size="small" variant="contained" color="primary" onClick={() => {
                  router.push({
                    pathname: '/misiones-create',
                    query: { item: JSON.stringify(item) },
                  });
                }}>
                  Terminar Misión
                </Button>
              )}
              {(item.estado === 1 || item.estado === 3) && (
                <AlertDialog
                  color="error"
                  actionButton="Desactivar"
                  title={`¿Estás seguro que deseas desactivar el registro de ${subtitle}?`}
                  handleAction={() => deleteItem(item.id, 2)}
                  icon={<DoDisturbOnIcon />}
                />
              )}
              {/* {endpoint === 'misiones'&& */}

                <Button size="small" variant="text" color="error" onClick={handleClose} sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  zIndex: 1,
                }}>

                  <CancelIcon />
                </Button>
                {endpoint === 'misiones' &&
              <Button size="small" variant="outlined" color="info" onClick={async () => {
                setChange(!change)
                if (!change) {
                  const response = await Axios.get(`mision-table-resumen/${item.id}`)
                  setElement(response.data);
                  
                  console.log(response);
                  console.log(element);
                }
              }} sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                marginbutn: 8,
                zIndex: 1,
              }}>{change ? 'Misión' : 'Etiquetas'}</Button>
            }
            </CardActions>
          </Card>
        </Box>
      </Modal>
    </>
  );
};
