import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    InputAdornment,
    SvgIcon, Typography,
    MenuItem,
    Select
} from '@mui/material';
import { Search as SearchIcon } from '../icons/search';
import { Upload as UploadIcon } from '../icons/upload';
import { Download as DownloadIcon } from '../icons/download';
import { redirect } from 'next/dist/server/api-utils';
import Router from 'next/router';
import AddIcon from '@mui/icons-material/Add';
import InfoIcon from '@mui/icons-material/Info';
import SearchInput from '../pages/searchInput';
import React from 'react';
import { flexbox } from '@mui/system';

const redirectCreate = (url) => {
    Router.push(url);
}
export const Toolbar2 = ({ title, subtitle, urlButton, searchItem, setSearchItem, state, setState, startDate, setStartDate, endDate, setEndDate }) => {


    const handleSubmitStateChange = (event) => {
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

                    <Button
                        color="primary"
                        variant="contained"
                        onClick={() => redirectCreate(urlButton)}
                    >
                        <AddIcon /> Agregar {subtitle}
                    </Button>
                </Box>
            </Box>
            <Box sx={{ mt: 3 }}>
                <Card>
                    <CardContent>
                        <Box sx={{ maxWidth:'100%', display: 'flex', gap: 10, alignItems: 'center' }}>
                            <SearchInput
                                searchItem={searchItem}
                                setSearchItem={setSearchItem}
                                title={title}
                            />
                            <Select
                                sx={{ marginTop: 2.5, paddingX: 1, width: '50%' }}
                                //   autoFocus

                                margin="dense"
                                id="name"
                                value={state}
                                onChange={handleSubmitStateChange}
                                displayEmpty
                                variant='standard'
                            >
                                <MenuItem value=''>Filtro de estados</MenuItem>

                                <MenuItem value={1}>Activo</MenuItem>
                                <MenuItem value={2}>Inactivo</MenuItem>
                                {title == 'Misiones' && (
                                    <MenuItem value={3}>Incompleto</MenuItem>
                                )}
                            </Select>

                            <TextField
                                id="startDate"
                                label="Fecha de inicio"
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                variant='standard'
                            />
                            <TextField
                                id="endDate"
                                label="Fecha de fin"
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                variant='standard'
                            />
                        </Box>

                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}