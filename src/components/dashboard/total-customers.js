import { Avatar, Box, Card, CardContent, Grid, Typography, capitalize } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import PeopleIcon from '@mui/icons-material/PeopleOutlined';
import { height } from '@mui/system';

export const TotalCustomers = ({props, misionesTotales}) => {
  const capitaltext = { textTransform: 'capitalize' };
  return (

    <Card  sx={{height: '100%'}} {...props}>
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

              sx={capitaltext}
            >
              Misiones totales
            </Typography>
            <Typography
              color="textPrimary"
              variant="h4"
            >
              {misionesTotales}
            </Typography>
          </Grid>
          <Grid item>
            <Avatar
              sx={{
                backgroundColor: 'success.main',
                height: 56,
                width: 56
              }}
            >

              <PeopleIcon />
            </Avatar>
          </Grid>
        </Grid>
       {/*  <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            pt: 2
          }}
        >
          <ArrowUpwardIcon color="success" />
          <Typography
            variant="body2"
            sx={{
              mr: 1
            }}
          >
            16%
          </Typography>
          <Typography
            color="textSecondary"
            variant="caption"
            sx={capitaltext}
          >
            Since last month
          </Typography>
        </Box> */}
      </CardContent>
    </Card>
  )
};
