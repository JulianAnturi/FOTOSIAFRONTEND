import { Avatar, Card, CardContent, Grid, Typography } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

export const TotalProfit = ({props, totalUsuarios}) => {
  const capitalText = {textTransform: 'capitalize'}
return (
  <Card sx={{height: '100%'}} {...props}>
    <CardContent>
      <Grid
        container
        spacing={3}
        sx={{ justifyContent: 'space-between' }}
        >
        <Grid item>
          <Typography
            color="textSecondary"
            gutterBottom
            variant="h6"
            sx={capitalText}
          >
            Total Usuarios
          </Typography>
          <Typography
            color="textPrimary"
            variant="h4"
            >
            {totalUsuarios}
          </Typography>
        </Grid>
        <Grid item>
          <Avatar
            sx={{
              backgroundColor: 'primary.main',
              height: 56,
              width: 56
            }}
            >
            <AttachMoneyIcon />
          </Avatar>
        </Grid>
      </Grid>
    </CardContent>
  </Card>
);
}
