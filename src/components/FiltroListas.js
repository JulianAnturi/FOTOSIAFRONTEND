import { useState} from 'react';
import { TextField, InputAdornment, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search'; // Puedes cambiar el ícono según tu preferencia

/**
 * Para usar este componente copia y pega las siguientes líneas en el componente padre 
 *     const [searchItem, setSearchItem] = useState('');
 *      *     En el useEffect agrega la dependencia searchItem  
 * @param setSearchItem este es el elemento que se escribe en el input 
 * @param subtitle Este es el elemento que esta en el placeholder ex: 'buscar Misión'
 * donde misión es el subtitle. 
* @returns 
 */
const FiltroListas = ({ setSearchItem , subtitle}) => {

  
  const [searchQuery, setSearchQuery] = useState('');
  const handleOnchange = (e) => {
    e.preventDefault();
    setSearchQuery(e.target.value)
    let value = e.target.value
    if(value.length == 0){
      setSearchItem('');
    }
    setSearchQuery(e.target.value);
  };

  const handleButtonClick = () => {
    setSearchItem(searchQuery);
  };
  return (
    <>
      <TextField
      id="searchbox"
        variant="outlined"
        fullWidth
        placeholder={`Buscar  ${subtitle}`}

        value={searchQuery}
        onChange={(e) => handleOnchange(e)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <Button
                variant='contained'
                color='success'
                onClick={handleButtonClick}
              >
                <SearchIcon style={{ color: 'white' }} />

              </Button>
            </InputAdornment>
          ),
        }}

      />

    </>
  );
}

export default FiltroListas;
