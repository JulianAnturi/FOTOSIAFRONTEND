import PropTypes from 'prop-types';
import { Avatar, Box, Card, CardContent, Divider, Grid, Typography } from '@mui/material';
import { Clock as ClockIcon } from '../../icons/clock';
import { Download as DownloadIcon } from '../../icons/download';

export const ProductCard = ({ product, onClick, ...rest }) => (
  <Card 
    sx={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      '&:hover': {
        boxShadow: '0 4px 8px 0 rgba(0,0,0,0.2)', // Opcional: Efecto de sombra al pasar el mouse
      },
      ...rest.sx
    }}
    onClick={() => onClick && onClick(product.id)} // Llama a onClick si se proporciona

  >
    <CardContent>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          pb: 3
        }}
      >
        <Avatar
          alt="Product"
          src='https://ieeecs-media.computer.org/wp-media/2023/06/26123911/Training-Data-in-ML-Projects.jpg'
          variant="square"
        />
      </Box>
      <Typography
        align="center"
        color="textPrimary"
        gutterBottom
        variant="h5"
      >
        {product.nombre}
      </Typography>
      <Typography
        align="center"
        color="textPrimary"
        variant="body1"
      >
        {product.descripcion}
      </Typography>
    </CardContent>
    <Box sx={{ flexGrow: 1 }} />
  
  </Card>
);

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  onClick: PropTypes.func
};
