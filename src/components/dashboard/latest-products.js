import {
  Box,
  Button,
  Card,
  CardHeader,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText
} from '@mui/material';

export const LatestProducts = ({ultimasEtiquetas},props) => {
  const products = ultimasEtiquetas;
  return (
    <Card sx={{height: '100%'}} {...props}>
      <CardHeader
        subtitle={`${products.length} in total`}
        title="Últimas Etiquetas"
      />
      <Divider />
      <List>
        {products.map((product, i) => (
          <ListItem
            divider={i < products.length - 1}
            key={product.id}
          >
            <ListItemAvatar>
              <img
                alt="etiqueta"
                src={product.imageUrl}
                style={{
                  height: 48,
                  width: 48
                }}
              />
            </ListItemAvatar>
            <ListItemText
              primary={product.name}
              secondary={`Fecha de actualización ${product.updatedAt == null ? '':product.updatedAt.slice(0, -12)}`}
            />
            <IconButton
              edge="end"
              size="small"
            >
            </IconButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          p: 2
        }}
      >
      </Box>
    </Card>
  );
}