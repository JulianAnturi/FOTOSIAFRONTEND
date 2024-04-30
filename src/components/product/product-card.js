import PropTypes from 'prop-types';
import { Avatar, Box, Divider, Grid, Icon, Tooltip } from '@mui/material';
import { Clock as ClockIcon } from '../../icons/clock';
import InfoIcon from '@mui/icons-material/Info';
import { Download as DownloadIcon } from '../../icons/download';
// import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Button, CardActionArea, CardActions } from '@mui/material';
import { WEB } from '../../config/links';
import ModalViideo from '../step-content-pages/ModalViideo';



export const ProductCard = ({ product, onClick, setOpenDialog, openDialog, ...rest }) => {
  const capitalizeText = { textTransform: 'capitalize' }

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <>
      <ModalViideo
        openDialog={openDialog}
        handleCloseDialog={handleCloseDialog}
        dialogContent="https://blob-fotos-ia-dev.s3.us-east-2.amazonaws.com/VisionIA/WhatsApp+Video+2024-04-30+at+10.24.42.mp4"

        // se requiere un link para el video
        // dialogContent={product.linkVideo}
      />
      <Card sx={{
        maxWidth: 345,
        display: 'flex',
        gap: 2,
        flexDirection: 'column',
        height: '100%',
        '&:hover': {
          boxShadow: '0 4px 8px 0 rgba(0,0,0,0.2)', // Opcional: Efecto de sombra al pasar el mouse
        },
        ...rest.sx
      }}
        onClick={() => onClick && onClick(product.id)}>

        <CardActionArea>
          <Icon sx={{ position: 'absolute', marginTop: 2, right: 15, width: '10%', height: '4vh' }} onClick={() => setOpenDialog(true)} >
            <Tooltip title="Explicación de modelo">
              <InfoIcon style={{ color: "white", fontSize: 30 }} />
            </Tooltip>
          </Icon>
          <CardMedia
            component="img"
            height="140"
            image={`${WEB}storage/` + product.image}
            alt={product.descriptionImage}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" sx={capitalizeText}>
              {product.nombre}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={capitalizeText}>
              {product.descripcion}
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardActions>
          Ultima Actualización: {product.updated_at.slice(0, -17)}
        </CardActions>

      </Card>

    </>
  );
}

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  onClick: PropTypes.func
};
