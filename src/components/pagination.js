import * as React from 'react';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function MyPagination({ currentPage, totalPages, onPageChange }) {
    const handlePageChange = (e, page) =>{
        onPageChange(page);
    }
  return (
    <Stack spacing={2} style={{marginTop: '30px',  }}>
      <Pagination style={{justifyContent: 'flex-end', backgroundColor: ''}}
        count={totalPages}
        page={currentPage}
        onChange={handlePageChange}
        renderItem={(item) => (
          <PaginationItem style={{alignSelf: 'end', backgroundColor:'white '}}
          {...item}
        //   slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
            icon={<ArrowBackIcon/>}
            nextIcon={<ArrowForwardIcon/>}
          />
        )}
      />
    </Stack>
  );
}