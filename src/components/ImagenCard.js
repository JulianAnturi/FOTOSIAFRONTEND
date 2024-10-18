import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red, green } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CloseIcon from '@mui/icons-material/Close';
import InfoIcon from '@mui/icons-material/Info';
import Modal from '@mui/material/Modal';
import { Box, CardActionArea, CardActions, Button } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import TodayIcon from '@mui/icons-material/Today';
import EventIcon from '@mui/icons-material/Event';
import PersonIcon from '@mui/icons-material/Person';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DateRangeIcon from '@mui/icons-material/DateRange';
import { ListItem, ListItemIcon, ListItemText } from '@mui/material';
import MyPagination from '../components/pagination'
import FeedIcon from '@mui/icons-material/Feed';
import { LightTooltip } from './Helpers/Tooltip';
import { DecryptData } from '../config/Crypt'
import Axios from '../config/axios'
import { maxHeight } from '@mui/system';

export function ImagenCard({ processed, compliesOcr, fetcheCodBodega, fetcheNombreCliente, fetcheClienteId, fetcheVendedorId, fetcheNombreBodega, fetche, activate, startDate, endDate, complies }) {
    const [open, setOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [faved, setFaved] = useState(0);
    const [data, setData] = useState([]);
    const [user, setUser] = useState({})
    const [image, setImage] = useState({})
    const [currentPage, setCurrentPage] = useState('1');
    const [totalPages, setTotalPages] = useState(0);
    const [limit, setLimit] = useState(9);

    // console.log(currentPage);
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };
    function toCapitalCase(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    const handleClose = () => setOpen(false);
    const handleOpen = (state, item) => { setImage(item); setOpen(true) };
    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        maxHeight: '90vh',
        overflow: 'auto',
        transform: 'translate(-50%, -50%)',
        maxWith: 1200,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
        borderStyle: 0,
        minWidth: 420,
    };
    const getUserNFaved = () => {
        let userFromStorage = DecryptData(localStorage.getItem('user'));
        userFromStorage = JSON.parse(userFromStorage)
        setUser(userFromStorage);
        let filterFaved = '';
        activate == 1 ? filterFaved = '&filterFaved=1' : filterFaved = '';
        return [userFromStorage.id, filterFaved, userFromStorage.empresa.empresaIdCeluweb];
    };

    useEffect(() => {
        const fetchData = async () => {
            let userNFaved = getUserNFaved();
            let usuario = userNFaved[0];
            let filterFaved = userNFaved[1];
            let celuwebId = userNFaved[2];

            // Aquí defines las variables para los parámetros adicionales
            let extraParams = '';
            if (fetcheNombreCliente) extraParams += `&nombreCliente=${fetcheNombreCliente}`;
            if (fetcheVendedorId) extraParams += `&vendedorId=${fetcheVendedorId}`;
            if (fetcheCodBodega) extraParams += `&codBodega=${fetcheCodBodega}`;
            if (compliesOcr) extraParams += `${compliesOcr}`;
            if (fetche) extraParams += `&mision=${fetche}`;
            // if (extraParams != '') { setCurrentPage('1'); }

            const response = await Axios.get(`image-cards?&limit=${limit}&page=${currentPage}&user=${usuario}${filterFaved}&start=${startDate}&end=${endDate}&celuwebId=${celuwebId}${complies}${extraParams}`);

            setData(response.data.data);
            setTotalPages(response.data.last_page);
        }

        fetchData();

    }, [fetche, currentPage, fetcheNombreCliente, compliesOcr, fetcheVendedorId, faved, activate, startDate, endDate, complies]);


    const favorite = async (imageId) => {
        let response = await Axios.post('favorites', { 'userId': user.id, 'imageId': imageId });
        setFaved(faved + 1);
    }

    const handleVerMasClick = (id) => {
        localStorage.setItem("id-Im", id)
        window.open(`/detalles`, '_blank');
    };

    const header = 110;
    const bodyHeight = Math.round(header * 1.618);

    const headerHeight = Math.round(bodyHeight * 0.4); // El header será el 30% de la altura del body
    const footerHeight = Math.round(bodyHeight * 0.1); // El footer será el 20% de la altura del body

    const formattedText = (text) => {
        return text.split(/(?<!\d)(\w+\s*:\s*)(?!\d)/g).map((part, index) => {
            // Detectar subtítulos con posibles espacios alrededor de ":"
            if (/^\w+\s*:\s*$/.test(part)) {
                return <strong key={index}><br />{part}</strong>;
            } else {
                return <span key={index}>{part}</span>;
            }
        });
    };

    return (
        <Grid container sx={{ textAlign: 'center' }}>
            <Grid container spacing={2} key='gridContainer' data-tour-step-img="paso-3">
                {data && data.length > 0 && data.map((item) => {
                    let color, icon;
                    if (item.procesado === 1) {
                        color = { bgcolor: green[500] };
                        icon = <TaskAltIcon />;
                    } else {
                        color = { bgcolor: red[500] };
                        icon = <CloseIcon />;
                    }
                    return (
                        <Grid sx={{ display: 'flex', justifyContent: 'center' }} item xs={12} sm={6} md={4} lg={3} key={item.id}>
                            <Card sx={{ width: 345, textTransform: 'capitalize' }} data-tour-step-img="paso-4">
                                <CardHeader

                                    sx={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(3,1fr)',
                                        padding: '16px 16px',
                                    }}

                                    height={headerHeight}
                                    avatar={
                                        <Box sx={{ maxWidth: '69' }}>
                                            <Avatar sx={{ ...color }} aria-label="recipe">
                                                {icon}
                                            </Avatar>
                                        </Box>
                                    }

                                    action={
                                        <Box sx={{ textAlign: 'right', maxWidth: '69' }}>
                                            <IconButton aria-label="settings" onClick={() => handleOpen(true, item)}>
                                                <InfoIcon />
                                            </IconButton>
                                        </Box>
                                    }

                                    title={
                                        <Box sx={{ maxWidth: '207', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                                            <LightTooltip title={item.nombre} placement="top">
                                                <span style={{ fontSize: '16px' }}>  {item.nombre.substring(0, 13)}</span>
                                            </LightTooltip>
                                        </Box>
                                    }
                                />
                                <CardMedia
                                    component="img"
                                    height={bodyHeight}
                                    image={item.url}
                                    alt={item.nombre}
                                />
                                <CardContent sx={{ padding: '5px 0 0 0' }} height={footerHeight} >
                                    {item.descripcion}
                                </CardContent>
                                <CardActions height={footerHeight} disableSpacing>
                                    <IconButton aria-label="add to favorites"
                                        onClick={() => favorite(item.id)}>
                                        {item.favorite == 1 ? (
                                            <FavoriteIcon
                                                sx={{
                                                    color: '#fff',
                                                    bgcolor: 'red',
                                                    borderRadius: '50%',
                                                    padding: '3px'
                                                }}
                                            />
                                        ) : (
                                            <FavoriteIcon />
                                        )}
                                    </IconButton>
                                    <Button
                                        size="small"
                                        variant="text"
                                        color="primary"
                                        onClick={() => handleVerMasClick(item.id)}><FeedIcon />
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    )
                })}
            </Grid>
            {data && data.length > 0 && (
                <MyPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            )}
            {data && data.length === 0 && (
                <Card sx={{ padding: '10px' }}>No hay datos, Ingresa un rango de fechas diferente. </Card>
            )}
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
                                {image?.contenido ? (
                                    <Typography variant="body1" component="p">
                                        <h2>Contenido reconocido</h2><br/>
                                        {formattedText(image?.contenido.coordenadas[0].classname)}
                                    </Typography>
                                ) : (
                                    <>
                                        <ListItem>
                                            <ListItemIcon>
                                                <TodayIcon />
                                            </ListItemIcon>
                                            <ListItemText>
                                                <Typography variant='body1'>
                                                    <b>Fecha inicial: </b>{image.fechaInicial}
                                                </Typography>
                                            </ListItemText>
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon>
                                                <EventIcon />
                                            </ListItemIcon>
                                            <ListItemText>
                                                <Typography variant='body1'>
                                                    <b>Fecha final: </b>{image.fechaFinal}
                                                </Typography>
                                            </ListItemText>
                                        </ListItem>
                                        {/* <ListItem> */}
                                        {/*     <ListItemIcon> */}
                                        {/*         <CalendarMonthIcon /> */}
                                        {/*     </ListItemIcon> */}
                                        {/*     <ListItemText> */}
                                        {/*         <Typography variant='body1'> */}
                                        {/*             <b>Días activos: </b>{image.dias} */}
                                        {/*         </Typography> */}
                                        {/*     </ListItemText> */}
                                        {/* </ListItem> */}
                                        <ListItem>
                                            <ListItemIcon>
                                                <PersonIcon />
                                            </ListItemIcon>
                                            <ListItemText>
                                                <Typography variant='body1'>
                                                    <b>Cliente: </b>{image.nombreCliente}
                                                </Typography>
                                            </ListItemText>
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon>
                                                <PersonIcon />
                                            </ListItemIcon>
                                            <ListItemText>
                                                <Typography variant='body1'>
                                                    <b>Vendedor: </b>{
                                                      image.vendedorId}
                                                </Typography>
                                            </ListItemText>
                                        </ListItem>
                                        <ListItem>
                                            <ListItemIcon>
                                                <DateRangeIcon />
                                            </ListItemIcon>
                                            <ListItemText>
                                                <Typography variant='body1'>
                                                    <b>Semanas: </b>{image.semanas}
                                                </Typography>
                                            </ListItemText>
                                        </ListItem>
                                    </>
                                )
                                }

                            </CardContent>
                        </CardActionArea>
                        <CardActions>

                            <Button
                                size="small"
                                variant="contained"
                                color="primary"
                                onClick={() => handleVerMasClick(image.id)}>Ver más
                            </Button>
                            <Button size="small" variant='contained' color="error" onClick={handleClose}>
                                cerrar
                            </Button>
                        </CardActions>
                    </Card>
                </Box>
            </Modal>
        </Grid >
    );
}
