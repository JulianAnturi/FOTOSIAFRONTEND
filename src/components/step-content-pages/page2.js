import { Button, Typography, Container, Box, Grid } from '@mui/material';
let cookieMisionCreated = {}
// import { products } from '../../__mocks__/products';
import { ProductCard } from '../product/product-card';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import SendIcon from '@mui/icons-material/Send';
import Cookies from 'universal-cookie';



function Page2Content({ selectedProductId, setSelectedProductId, formMision, setFormMision, setShowNextButton, setMisionCreated, misionCreated, showNextButton }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const form = formMision
  const [products, setProducts] = useState([]);
  useEffect(()=>{
    console.log(Cookies);
    const user = JSON.parse(localStorage.getItem('user'));
    
    const getModelos = async(user) =>{
      // user = 8;
     let response = await axios.get(`http://127.0.0.1:8000/api/modelos-por-usuario/${user}`);
      console.log(response.data)
      setProducts(response.data);
    } 
    getModelos(user.id);

  }, []);
   useEffect(()=>{
    console.log(misionCreated);
  },[misionCreated]); 



  const handleCardClick = (productId) => {
    setSelectedProductId(productId);

    setFormMision(prevState => ({ ...prevState, modeloId: productId }));
    form.modeloId = productId;
  };

  return (
    <>
      <Typography
        sx={{ m: 1 }}
        variant="h4"
      >
        Modelo
      </Typography>
      <Container maxWidth={false}>

        <Box sx={{ pt: 3 }}>
          <Grid
            container
            spacing={3}
          >
             {products && products.map((product) => (
              <Grid
                item
                key={product.id}
                lg={4}
                md={6}
                xs={12}
              >
                <ProductCard product={product}
                  onClick={() => handleCardClick(product.id)}
                  sx={{
                    cursor: 'pointer',
                    border: selectedProductId === product.id ? '2px solid blue' : 'none',
                  }} />
              </Grid>
            ))} 
          </Grid>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            pt: 3
          }}
        >
        </Box>

        {!showNextButton && (

          <Button onClick={async () => {
            if (form.modeloId > 0) {
              try {
              if(stepBack >0){
                const res = await axios.patch('http://127.0.0.1:8000/api/misiones', )
              }else{

                form.paso = 2;
                form.modeloId
                const response = await axios.post('http://127.0.0.1:8000/api/misiones', form);
                await setMisionCreated(response.data.data)
                
                setMessage('mision creada, continue con el proceso para activarla');
                setTimeout(() => { setMessage('') }, 5000);
                
              }
                setShowNextButton(true)
              } catch (err) {
                console.error(err)
              }
              
            } else {
              setError('por favor seleccione un modelo')
              setTimeout(() => { setError('') }, 5000)
            }
}}
            variant='contained'
            color='success'
          >
            <SendIcon />
            Crear Mision
          </Button>
        )}
        {message && (
          <Alert severity="success">{message}</Alert>
        )}
        {error && (
          <Alert severity="error">{error}</Alert>
        )}
      </Container>
    </>
  )
}

export default Page2Content;