import * as React from 'react';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Box, Input } from '@mui/material';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { parse } from 'date-fns';

/**
 * 
 * @param {currentPage} currentPage la pagina actual 
 * @param {totalPages} totalPages el total De las paginas 
 * @param {onPageChange} onPageChange de cambio de pagina 
 * @param {limit} limit Número de filas por tabla, para que se renderice esta opcion limit debe ser mayor a 0  
 * @param {Setlimit} Setlimit establece el limite de paginación de la pagina   
 * @returns 
 */
export default function MyPagination({ currentPage, totalPages, onPageChange, limit,setLimit }) {
  let paginasTotal = parseInt(totalPages)
  const handlePageChange = (e, page) => {
    onPageChange(page);
  }
  const handleLimitChange = (event) => {
    setLimit(event.target.value);
  };
  return (
    <Stack
    direction="row"
    spacing={2}
    alignItems="center"
    justifyContent="space-around"
    style={{ margin: '20px 0 10px 0' }}
  >
     <Pagination
      style={{ justifyContent: 'flex-end', backgroundColor: '' }}
      count={paginasTotal}
      page={currentPage}
      onChange={handlePageChange}
      renderItem={(item) => (
        <PaginationItem
          style={{ alignSelf: 'end', backgroundColor: currentPage === item.page ? '#dddd': 'white' }}
          {...item}
          icon={<ArrowBackIcon />}
          nextIcon={<ArrowForwardIcon />}
        />
      )}
    /> 
    {limit > 0 && (
      <Box display="flex" alignItems="center" >
        <span style={{ marginRight: '0.5rem' }}>Filas por página</span>
{/*           <Input value={limit} disabled sx={{minWidth: '2ch', maxWidth: '2ch'}} />
        <span style={{ marginRight: '0.5rem' }}>Cambiar</span> */}

        <FormControl>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={limit}
            onChange={handleLimitChange}
            sx={{ fontSize: '0.8rem' }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={20}>20</MenuItem>
            <MenuItem value={30}>30</MenuItem>
          </Select>
        </FormControl>

      </Box>
    )}
  </Stack>
  );
}