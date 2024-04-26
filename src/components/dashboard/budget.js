import { Avatar, Box, Card, CardContent, Grid, Typography } from '@mui/material';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import MoneyIcon from '@mui/icons-material/Money';

export const Budget = ({props, imagenesProcesadas}) => {
  const capitaltext = {textTransform: 'capitalize'};
  return (

    <Card
      sx={{ height: '100%' }}
      {...props}
    >
      <CardContent>
        <Grid
          container
          spacing={3}
          sx={{ justifyContent: 'space-between' }}
        >
          <Grid item>
            <Typography sx={capitaltext}
              color="textSecondary"
              gutterBottom
              variant="h6"

            >
              Imagenes Procesadas
            </Typography>
            <Typography
              color="textPrimary"
              variant="h4"
            >
              {imagenesProcesadas}
            </Typography>
          </Grid>
          <Grid item>
            <Avatar
              sx={{
                backgroundColor: 'error.main',
                height: 56,
                width: 56
              }}
            >
              <MoneyIcon />
            </Avatar>
          </Grid>
        </Grid>
        <Box
          sx={{
            pt: 2,
            display: 'flex',
            alignItems: 'center'
          }}
        >
        {/*   <ArrowDownwardIcon color="error" />
          <Typography
            color="error"
            sx={{
              mr: 1
            }}
            variant="body2"
          >
            12%
          </Typography>
          <Typography
            color="textSecondary"
            variant="caption"
            sx={capitaltext}
          >
            Since last month
          </Typography> */}
        </Box>
      </CardContent>
    </Card>
  )
};
