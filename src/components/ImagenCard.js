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
import axios from 'axios';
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
import { API } from '../config/links';
import FeedIcon from '@mui/icons-material/Feed';

export function ImagenCard({ fetche }) {

    const [open, setOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [faved, setFaved] = useState(0);
    const [data, setData] = useState([]);
    const [user, setUser] = useState({})
    const [image, setImage] = useState({})
    const [fetched, setFetched] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [paginaActual, setpaginaActual] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [query1, setCurretQuery1] = useState(0);
    const [query2, setCurretQuery2] = useState(0);
    const [limit, setLimit] = useState(9);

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
        transform: 'translate(-50%, -50%)',
        maxWith: 1200,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
        borderStyle: 0,
        minWidth: 420,
    };


    useEffect(() => {
        const userFromStorage = JSON.parse(localStorage.getItem('user'));
        setUser(userFromStorage);
        const fetchData = async () => {
            const response = await axios.get(`${API}image-cards?limit=${limit}&page=${currentPage}`);
            setData(response.data.data);
            setCurrentPage(response.data.current_page);
            setTotalPages(response.data.last_page);
        }
        if (fetche == 0) {
            fetchData();
        }

    }, [fetche, currentPage, faved])

    useEffect(() => {
        const fetchData = async () => {
            const res = await axios.get(`${API}image-by-mision/${fetche}?page=${currentPage}`)

            setData(res.data.data);
            setCurrentPage(res.data.current_page)
            setTotalPages(res.data.last_page)
        }
        if (fetche > 0) {
            fetchData();
        }
    }, [fetche, currentPage, faved])

    const handleExpandClick = () => {
        setExpanded(!expanded);
    };
    const favorite = async (imageId) => {
        let response = await axios.post(`${API}favorites`, { 'userId': user.id, 'imageId': imageId });
        setFaved((count) => count + 1);
    }
    function handleFavoriteClick(imageId) {
        favorite(imageId);
    }

    const handleVerMasClick = (id) => {
        localStorage.setItem("id-Im", id)
        window.open(`/detalles`, '_blank');
    };

    return (
        <>
            <Grid container spacing={2} key='gridContainer' >
                {data.map((item) => {
                    let color, icon, faved;
                    if (item.procesado == 1) {
                        color = { bgcolor: green[500] };
                        icon = <TaskAltIcon />;
                    } else {
                        color = { bgcolor: red[500] };
                        icon = <CloseIcon />;
                    }
                    return (
                        <Grid item xs={12} sm={6} md={4} key={item.id} >
                            <Card sx={{ maxWidth: 345, textTransform: 'capitalize' }} >
                                <CardHeader
                                    avatar={
                                        <Avatar sx={{ ...color }} aria-label="recipe">
                                            {icon}
                                        </Avatar>
                                    }
                                    action={
                                        <IconButton aria-label="settings" onClick={() => handleOpen(true, item)}>
                                            <InfoIcon  />
                                        </IconButton>
                                    }
                                    title={item.nombre}
                                    subheader={item.empresa}
                                />
                                <CardMedia
                                    component="img"
                                    height="194"
                                    image={item.url}
                                    alt={item.nombre}
                                />
                                <CardContent>
                                    <Typography variant="body2" color="text.secondary">
                                        {item.descripcion}
                                    </Typography>
                                </CardContent>
                                <CardActions disableSpacing>
                                    <IconButton aria-label="add to favorites"
                                        onClick={() => handleFavoriteClick(item.id)}>
                                        {item.userId == user.id && (
                                            <FavoriteIcon
                                                sx={{
                                                    color: '#fff',
                                                    bgcolor: 'red',
                                                    borderRadius: '50%',
                                                    padding: '4px'
                                                }}
                                            />
                                        )}
                                        {item.userId != user.id && (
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
            {data.length > 0 && (
                <MyPagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            )}
            {data.length == 0 && (
                <div>No hay datos...</div>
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
                                <Typography gutterBottom variant="h5" component="div">
                                    <h4>{image && image.mision ? toCapitalCase(image.mision) : ''}</h4>
                                </Typography>
                                <ListItem>
                                    <ListItemIcon>
                                        <DescriptionIcon />
                                    </ListItemIcon>
                                    <ListItemText>
                                        <Typography variant='body1'>
                                            <b>Descripción: </b>{image.descripcion}
                                        </Typography>
                                    </ListItemText>
                                </ListItem>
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
                                <ListItem>
                                    <ListItemIcon>
                                        <CalendarMonthIcon />
                                    </ListItemIcon>
                                    <ListItemText>
                                        <Typography variant='body1'>
                                            <b>Días activos: </b>{image.dias}
                                        </Typography>
                                    </ListItemText>
                                </ListItem>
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
                                            <b>Vendedor: </b>{image.nombreVendedor}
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
        </>
    );
}