// import { Button, Input, makeStyles } from '@material-ui/core';
import { Button, Input } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
/**
 * 
 * @param {*} setImage aqui debes unar un useState asi, const [image, setImage] = useState(''); 
 * @returns retorna la imagen subida en un formato de base64 y lista para enviarse al backend.
 */
function FileInput( {setImage} ) {
//   const classes = useStyles();
    
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result.replace(/^data:.+;base64,/, '');
        setImage(base64String);
        // Aquí puedes enviar la cadena base64 al backend
      };
      reader.readAsDataURL(file);
    }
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
        <Button variant="contained" component="span"  color='secondary'>
        <CloudUploadIcon sx={{mr: '5px'}}/> 
          Subir imagen 
        </Button>
      </label>
    </div>
  );
}

export default FileInput;
