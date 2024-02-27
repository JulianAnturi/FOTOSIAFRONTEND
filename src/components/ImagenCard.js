import { styled } from '@mui/material/styles';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Collapse from '@mui/material/Collapse';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { red, green } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { object } from 'prop-types';
import Grid from '@mui/material/Grid';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CloseIcon from '@mui/icons-material/Close';
import { ConstructionRounded } from '@mui/icons-material';

const ExpandMore = styled((props) => {
    const { expand, ...other } = props;
    return <IconButton {...other} />;
})(({ theme, expand }) => ({
    transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest,
    }),
}));

export function ImagenCard() {

    const [expanded, setExpanded] = useState(false);
    const [fetched, setFetched] = useState(false);
    const [faved, setFaved] = useState(false);
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async (url) => {
            const response = await axios.get(url)
            setFetched(true)
            setData(response.data)
            console.log(response.data);

        }
        if (!fetched) { fetchData('http://127.0.0.1:8000/api/image-cards') }
        // console.log(data)
    })

    const handleExpandClick =  () => {
        setExpanded(!expanded);
    };
     const favorite = async(imageId)=>{
        let user = JSON.parse(localStorage.getItem('user'))
        
        console.log(imageId)
        console.log(user.id)
        
        let response = await axios.post('http://127.0.0.1:8000/api/favorites', {'userId': 1, 'imageId': 1});
        console.log(response)
    }
    function handleFavoriteClick(imageId) {
        
        setFaved(prev => !prev);
    
        
        favorite(imageId);
      } 
    

    return (
        <>

            <Grid container spacing={2} >
        
                 {data.map((item) => {
                    let color, icon;

                    if (item.procesado == 1) {
                        color = { bgcolor: green[500] };
                        icon = <TaskAltIcon />;
                    } else {
                        color = { bgcolor: red[500] };
                        icon = <CloseIcon />;
                    }
                    return (
                        <Grid item xs={12} sm={6} md={4} >
                             <Card sx={{ maxWidth: 345 }} >
                                <CardHeader
                                    avatar={
                                        <Avatar sx={{ ...color }} aria-label="recipe">
                                            {icon}
                                        </Avatar>
                                    }
                                    action={
                                        <IconButton aria-label="settings">
                                            <MoreVertIcon />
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
                                    <IconButton aria-label="add to favorites">
                                        <FavoriteIcon onClick={()=> handleFavoriteClick(item.id)}  />
                                    </IconButton>
                                    <IconButton aria-label="share">
                                        <ShareIcon />
                                    </IconButton>
                                    <ExpandMore
                                        expand={expanded}
                                        onClick={() =>handleExpandClick()}
                                        aria-expanded={expanded}
                                        aria-label="show more"
                                    >
                                        <ExpandMoreIcon />
                                    </ExpandMore>
                                </CardActions>
                                <Collapse in={expanded} timeout="auto" unmountOnExit>
                                    <CardContent>
                                        <Typography paragraph>Method:</Typography>
                                        <Typography paragraph>
                                            Heat
                                        </Typography>
                                        <Typography paragraph>
                                        heat
                                        </Typography>
                                        <Typography paragraph>
                                        Heat
                                           
                                        </Typography>
                                        <Typography>
                                          serve.
                                        </Typography>
                                    </CardContent>
                                </Collapse>
                            </Card> 
                        </Grid>

                    )
                })} 
            </Grid>
        </>
    );

}
