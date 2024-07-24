import { Button, Typography, Container, Box, Grid, CardMedia, Card, CardActionArea, Icon, Tooltip, CardContent, CardActions } from '@mui/material';
import { API } from '../../config/links';
import { ProductCard } from '../product/product-card';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Alert from '@mui/material/Alert';
import SendIcon from '@mui/icons-material/Send';
import { DecryptUser } from '../../config/Crypt';
import Router from 'next/router';
import Axios from '../../config/axios';
import Tour from '../Tour';
import { MisionItemsPage2 } from '../TourSteps/misionStep';
import AlertDialog from '../Helpers/AlertDialog';


function Page2Content({ dataFormStep2, selectedProductId, setSelectedProductId, formMision, setFormMision, setShowNextButton, setMisionCreated, misionCreated, showNextButton, setStepBack, stepBack }) {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [openDialog, setOpenDialog] = useState(false)

  let form = formMision ;
  // let form = dataFormStep2 ==! null ? formMision : dataFormStep2;

  // console.log( form);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const user = DecryptUser();
    const getModelos = async (user) => {
      let response = await Axios.get(`modelos-por-usuario/${user.id}`);
      setProducts(response.data);
    }
    getModelos(user);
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

  const submit = async () => {
    const url = `${API}misiones`;

    try {
      // console.log(form);
      const response = await axios.post(url, form);
      // console.log('Response:', response);
      Router.push('/misiones');
    } catch (error) {
      console.error('Error submitting the form:', error);
    }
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
            <Grid
              item
              // xs={12} //0
              // sm={12} //600
              // md={6} //900
              // lg={6} //1200
              // xl={4} //1500  
              // xxl={3} //1800
              style={
                {
                  display: 'flex',
                  justifyContent: 'flex-end',
                  flexDirection: 'row-reverse',
                  flexWrap: 'wrap',
                  gap: 20
                }
              }
            >
              {products && products.map((product) =>
              (
                product.id === 6 ? null
                  : <ProductCard
                    key={product.id}
                    product={product}
                    openDialog={openDialog}
                    setOpenDialog={setOpenDialog}
                    onClick={() => handleCardClick(product.id)}
                    sx={{
                      minWidth: 340,
                      cursor: 'pointer',
                      border: selectedProductId === product.id ? '2px solid #460BAD' : 'none',

                    }} />

              ))}
              <Card sx={{
                minWidth: 340,
                maxWidth: 340,
                display: 'flex',
                flexDirection: 'column',
                border: selectedProductId === 6 ? '2px solid #460BAD' : 'none',
                '&:hover': {
                  boxShadow: '0 4px 8px 0 rgba(0,0,0,0.2)', // Opcional: Efecto de sombra al pasar el mouse
                },
              }}
                onClick={() => handleCardClick(6)}>

                <CardActionArea>

                  <CardMedia
                    component="img"
                    height="140"
                    image='https://blob-fotos-ia-dev.s3.us-east-2.amazonaws.com/VisionIA/OCR.jpeg'
                    alt='imagenOCR'
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5" component="div" sx={{ textTransform: 'initial' }}>
                      OCR
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'initial' }}>
                      Este modelo reconoce textos e codigos de barra
                    </Typography>
                  </CardContent>
                </CardActionArea>
                <CardActions>
                  Ultima Actualización: 2024-07-29
                </CardActions>
              </Card>
            </Grid>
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

        {selectedProductId === 6 ?
          <AlertDialog handleAction={submit} title="Finalizar proceso" color="success" actionButton="Terminar" icon={<SendIcon />}>
            <Typography variant='subtitle2' sx={{ margin: '0 30px 20px 30px' }}>Al escoger este modelo la misión se activa automaticamente</Typography>
          </AlertDialog>
          : !showNextButton && (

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

                    if (selectedProductId === 6) {
                      setShowNextButton(false)
                    } else {
                      setShowNextButton(true)
                    }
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