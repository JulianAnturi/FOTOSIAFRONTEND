import * as React from 'react';
import TextField from '@mui/material/TextField';


export default function SearchInput({searchItem, setSearchItem,title}) {

  const handleSubmit = (event) => {
    event.preventDefault();
    setSearchItem(event.target.value);
  };

  return (
    <React.Fragment>
      <TextField
      
        autoFocus
        margin="dense"
        id="name"
        value={searchItem}
        onChange={handleSubmit}
        label={'Buscar '+title.toLowerCase()}
        type="text"
        variant="standard"
      />

    </React.Fragment>
  );
}


