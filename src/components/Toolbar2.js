import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
    MenuItem,
    Select,
    Grid
} from '@mui/material';
import Router from 'next/router';
import AddIcon from '@mui/icons-material/Add';
import FiltroListas from './FiltroListas';
const redirectCreate = (url) => {
    Router.push(url);
}
export const Toolbar2 = ({ title, subtitle, urlButton, setSearchItem, state, setState, startDate, setStartDate, endDate, setEndDate }) => {


    const handleStateChange = (event) => {
        event.preventDefault();
        setState(event.target.value);
    };

    return (
        <Box sx={{ mt: 3 }}  >
            <Box
                sx={{
                    alignItems: 'center',
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    m: -1,
                }}
            >
                <Typography
                    sx={{ m: 1 }}
                    variant="h4"
                >
                    {title}
                </Typography>
                <Box sx={{ m: 1 }}>
                    {subtitle === 'ocr' || subtitle === 'logs' ? null :
                        <Button
                            data-tour-step-general="paso-1"
                            color="primary"
                            variant="contained"
                            onClick={() => redirectCreate(urlButton)}
                        >
                            <AddIcon /> Agregar {subtitle}
                        </Button>
                    }
                </Box>
            </Box>
            <Box sx={{ mt: 3 }} data-tour-step-general="paso-2">
                <Card>
                    <CardContent>
                        <Box >
                            <Grid container spacing={2}>
                                {/* <Grid container spacing={1} item xs={12} md={12}> */}
                                <Grid item xs={12} sm={6} md={3} data-tour-step-general="paso-2-2">
                                    {/* buscar elemento */}
                                    <FiltroListas setSearchItem={setSearchItem} subtitle={subtitle} />
                                </Grid>
                                {subtitle === 'logs' ? null :
                                    <>
                                        <Grid item xs={12} sm={6} md={3} sx={{ marginBottom: '10px' }} >
                                            {/* Buscar estado  */}
                                            <Select sx={{ width: '100%' }}
                                                // sx={{ paddingX: 1 }}
                                                //   autoFocus
                                                data-tour-step-general="paso-2-3"
                                                margin="dense"
                                                id="name"
                                                value={state}
                                                onChange={handleStateChange}
                                                displayEmpty
                                                variant='outlined'
                                            >
                                                <MenuItem value=''>Filtro de estados</MenuItem>

                                                <MenuItem value={1}>Activo</MenuItem>
                                                <MenuItem value={2}>Inactivo</MenuItem>
                                                {title == 'Misiones' && (
                                                    <MenuItem value={3}>Incompleto</MenuItem>
                                                )}
                                            </Select>
                                        </Grid>
                                    </>
                                }
                                <Grid item xs={12} sm={12} md={6} pl={1} >
                                    <Grid container spacing={1} data-tour-step-general="paso-2-4">
                                        <Grid item xs={12} sm={6} md={6} sx={{ marginBottom: '10px' }}>
                                            <TextField
                                                sx={{ width: '100%' }}
                                                id="startDate"
                                                label="Fecha de inicio"
                                                type="date"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                InputLabelProps={{
                                                    shrink: true,
                                                }}
                                                variant='outlined'
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6} md={6} sx={{ marginBottom: '10px' }}>
                                            <TextField
                                                sx={{ width: '100%' }}
                                                id="endDate"
                                                label="Fecha de fin"
                                                type="date"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                InputLabelProps={{
                                                    shrink: true,
                                                }}
                                                variant='outlined'
                                            />

                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Grid>
                            {/* setSearchQuery={setSearchQuery}  searchQuery={searchQuery} setSearchItem={setSearchItem} */}
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}