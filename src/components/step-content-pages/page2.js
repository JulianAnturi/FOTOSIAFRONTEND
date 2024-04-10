import { Button, Typography, Container, Box, Grid } from '@mui/material';
let cookieMisionCreated = {}
import { API } from '../../config/links';
// import { products } from '../../__mocks__/products';
import { ProductCard } from '../product/product-card';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import SendIcon from '@mui/icons-material/Send';

function Page2Content({ selectedProductId, setSelectedProductId, formMision, setFormMision, setShowNextButton, setMisionCreated, misionCreated, showNextButton, setStepBack, stepBack }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const form = formMision
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const getModelos = async (user) => {
      let response = await axios.get(`${API}modelos-por-usuario/${user}`);
      setProducts(response.data);
    }
    getModelos(user.id);

  }, []);

  const ok = (estado)=>{
    setMessage('Misión '+ estado +', continue con el proceso para activarla ');
    setTimeout(() => { setMessage('') }, 5000);
    setShowNextButton(true);
  }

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
          // spacing={1}
          >
            {products && products.map((product) =>
            (
              <Grid
                item
                key={product.id}
                lg={4}
                md={6}
                sm={12}
                xs={12}
                style={
                  {
                    display: 'flex',
                    justifyContent: 'center',
                  }
                }
              >
                <ProductCard
                  product={product}
                  onClick={() => handleCardClick(product.id)}
                  sx={{
                    minWidth: 340,
                    cursor: 'pointer',
                    border: selectedProductId === product.id ? '2px solid #460BAD' : 'none',
                    
                  }} />
              </Grid>
            ))}
          </Grid>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            pt: 3,
            textTransform: 'capitalize'
          }}
        >
        </Box>

        {!showNextButton && (

          <Button onClick={async () => {

            if (form.modeloId > 0) {
              const url = `${API}misiones`;
              form.modeloId
              form.paso = 2;
              if (stepBack > 0) {
                
                const res = await  axios.post(`${url}/${stepBack}/${misionCreated.misionId}`, form);
                const created = res.data.data
                const misionCreada = {'misionId': created.id,'modeloId': created.modeloId}
                setMisionCreated(misionCreada);
                  ok('actualizada');
                  // setStepBack(0); 
              } else {
                try {
                  const response = await axios.post(url, form);
                  setMisionCreated(response.data.data)
                    ok('creada');
                  setShowNextButton(true)
                } catch (err) {
                  console.error(err)
                }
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