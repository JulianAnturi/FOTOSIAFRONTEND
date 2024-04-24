// import { Button, Input, makeStyles } from '@material-ui/core';
import { Button, Input } from '@mui/material';


/* const useStyles = makeStyles((theme) => ({
  input: {
    display: 'none',
  },
})); */

function FileInput( {setImage} ) {
//   const classes = useStyles();
    
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const imageUrl = URL.createObjectURL(file)
    setImage(imageUrl)
    // Aquí puedes manejar el archivo como necesites
    // console.log('Archivo seleccionado:', file);
  };

  return (
    <div style={{margin: '10px 0 10px 0'}}>
      <input
      style={{display: 'none'}}
        accept="image/*" // Puedes especificar los tipos de archivo permitidos aquí
        id="contained-button-file"
        multiple
        type="file"
        onChange={handleFileChange}
      />
      <label htmlFor="contained-button-file">
        <Button variant="contained" component="span" color='secondary'>
          Subir Imagen 
        </Button>
      </label>
    </div>
  );
}

export default FileInput;
