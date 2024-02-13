import { Button, Typography, TextField, RadioGroup, FormControlLabel, Radio, Checkbox, Container, Box, Grid, Pagination, Table, TableBody, TableCell, TableHead, TablePagination, TableRow } from '@mui/material';
import { products } from '../../__mocks__/products';
import { ProductCard } from '../product/product-card';
import { useState } from 'react';
import axios from 'axios';


function Page2Content({selectedProductId, setSelectedProductId, formMision, setFormMision, setShowNextButton}) {

//   const [selectedProductId, setSelectedProductId] = useState(null);
//   const [formMision, setFormMision] = useState({});
const form = formMision

  const handleCardClick = (productId) => {
    setSelectedProductId(productId);
    setFormMision(prevState => ({ ...prevState, modeloId: productId }));
    form.modeloId = productId;
    console.log(form)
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

            {/*           <Pagination
            color="primary"
            count={3}
            size="small"
          /> */}
          </Box>
          <Button onClick={async () => {
             if (form.modeloId > 0) {
              try {

                const response = await axios.post('http://127.0.0.1:8000/api/misiones', form);
                setMisionCreated(response.data.data)
                console.log(response.data.data)
                console.log(response)



              } catch (err) {
                console.error(err)
              }
            } setShowNextButton(true)
          }}>
            enviar
          </Button>

        </Container>
      </>
    )


  }

  export default Page2Content;