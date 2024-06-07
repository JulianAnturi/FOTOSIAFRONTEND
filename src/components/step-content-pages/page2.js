import { Button, Typography, Container, Box, Grid } from '@mui/material';
import { API } from '../../config/links';
import { ProductCard } from '../product/product-card';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import SendIcon from '@mui/icons-material/Send';
import { DecryptUser } from '../../config/Crypt';
import Axios from '../../config/axios';
import Tour from '../Tour';
import { MisionItemsPage2 } from '../TourSteps/misionStep';


function Page2Content({ selectedProductId, setSelectedProductId, formMision, setFormMision, setShowNextButton, setMisionCreated, misionCreated, showNextButton, setStepBack, stepBack }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [openDialog, setOpenDialog] = useState(false)

  const form = formMision
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const user = DecryptUser();
    const getModelos = async (user) => {
      let response = await Axios.get(`modelos-por-usuario/${user.id}`);
      setProducts(response.data);
    }
    getModelos(user);
console.log(user);
  }, []);



  const ok = (estado) => {
    setMessage('Misión ' + estado + ', continue con el proceso para activarla ');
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
      <Tour steps={MisionItemsPage2} />


        <Box sx={{ pt: 3 }}>
          <Grid
          data-tour-step-mision-page2="paso-1"
            container
            spacing={3}
          >
            {products && products.map((product) =>
            (
              <Grid
                item
                key={product.id}
                xs={12} //0
                sm={12} //600
                md={6} //900
                lg={6} //1200
                xl={4} //1500
                xxl={3} //1800
                style={
                  {
                    display: 'flex',
                    justifyContent: 'center',
                  }
                }
              >
                <ProductCard
                  product={product}
                  openDialog={openDialog}
                  setOpenDialog={setOpenDialog}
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

                const res = await axios.post(`${url}/${stepBack}/${misionCreated.misionId}`, form);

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
            Crear Misión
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