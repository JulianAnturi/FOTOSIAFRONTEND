import { Button, Typography, Container, Box, Grid } from '@mui/material';
import { products } from '../../__mocks__/products';
import { ProductCard } from '../product/product-card';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import SendIcon from '@mui/icons-material/Send';


function Page2Content({ selectedProductId, setSelectedProductId, formMision, setFormMision, setShowNextButton, setMisionCreated, showNextButton }) {
  console.log(showNextButton)
  //   const [selectedProductId, setSelectedProductId] = useState(null);
  //   const [formMision, setFormMision] = useState({});
  // const [showNexButton, setShowNextButton] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const form = formMision

  const handleCardClick = (productId) => {
    // console.log(form)
    setSelectedProductId(productId);
    setFormMision(prevState => ({ ...prevState, modeloId: productId }));
    form.modeloId = productId;
    // setShowNextButton(true)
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
            {products.map((product) => (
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
                form.paso = 2;
                form.modeloId
                const response = await axios.post('http://127.0.0.1:8000/api/misiones', form);
                setMisionCreated(response.data.data)
                console.log(response.data.data)
                console.log(response)
                setMessage('mision creada, continue con el proceso para activarla');
                setTimeout(() => { setMessage('') }, 5000)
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
            <SendIcon/>
            enviar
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