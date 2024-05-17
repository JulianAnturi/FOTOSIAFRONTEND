import Head from 'next/head';

import { Box, Button, Card, Container, Grid, Icon, Link, Modal, Table, TextField, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import moment from 'moment/moment';
import { API } from '../config/links';
import Axios from '../config/axios';
import Alerta from '../components/alert';

//img 
import img from '../../public/static/images/logo/icoBit.png'

const detalles = (props) => {
  let id_im = parseInt(localStorage.getItem("id-Im"));

  //get values 
  const [image, setImage] = useState("");
  const [urlImage, setUrlImage] = useState("");
  const [explicacion, setExplicacion] = useState("");
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [cs, setCs] = useState([]);
  const [backup, setBackup] = useState([]);
  const [newList, setNewList] = useState([]);
  const [coordinates, setCoordinates] = useState([]);
  const [refresh, setRefresh] = useState(0);
  //referer
  const canvasRef = useRef(null);
  //binary
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleChange = (e) => {
    setExplicacion(e.target.value);
  };

  // #region  GET DELTAILS IMAGE

  const getImage = async () => {
    try {
      const response = await Axios.get(`imagenes-detalles/${id_im}`)
      console.log(response.data.mision.nombre);
      const data = await response.data

      setImage(data);
      const img = data;
      const cs = img.coordinates;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      setUrlImage(img.url)
      var imgPath = img.url //img.url;
      var image = new Image();
      image.src = imgPath;
      let mydict = {};

      cs.forEach((c) => {
        if (typeof mydict[c.classname] === "undefined")
          mydict[c.classname] =
            "#" + Math.floor(Math.random() * 16777215).toString(16);
      });
      setCs(cs);
      setBackup(cs);

      image.onload = function () {
        ctx.drawImage(image, 0, 0);
        cs.forEach((c) => {
          const yMin = c.yMin;
          const yMax = c.yMax;
          const xMin = c.xMin;
          const xMax = c.xMax;
          ctx.beginPath();
          ctx.lineWidth = "5";
          ctx.strokeStyle = mydict[c.classname];
          ctx.rect(xMin, yMin, xMax - xMin, yMax - yMin);
          //ctx.setLineDash([2, 5, 5, 15]);
          ctx.fillStyle = mydict[c.classname];
          ctx.font = "bold 10pt sans-serif";
          ctx.fillText(c.classname, xMin, yMin - 2);
          ctx.stroke();
        });
      }

    } catch (error) {
      console.error(error);
    }
  };

  // #region  GET COODINATES

  const getCoordinates = async () => {
    try {
      const response = await axios.get(`${API}coordenadas/${id_im}`)
      let data = await response.data
      const newlist = data.filter(
        (x) => x.nombre == "TAPAS" || x.nombre == "PRECIOS" || x.nombre == "ARBOL"
      );
      setNewList(newlist);
      data = data.filter(
        (x) => x.nombre != "TAPAS" && x.nombre != "PRECIOS" && x.nombre != "ARBOL"
      );
      data = data.map((d) => {
        return {
          ...d,
          select: true,
        };
      });
      setCoordinates(data);
    } catch (error) {
      console.error(error);
    }
  };

  // #region  DELETE ETIQUETA

  const deleteObject = (c) => {
    let newCs = cs;
    newCs = newCs.filter((x) => x.classname != c.nombre);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let image = new Image();
    image.src = urlImage;

    let mydict = {};

    newCs.forEach((c) => {
      if (typeof mydict[c.classname] === "undefined")
        mydict[c.classname] =
          "#" + Math.floor(Math.random() * 16777215).toString(16);
    });

    image.onload = function () {
      ctx.drawImage(image, 0, 0);
      newCs.forEach((c) => {
        const yMin = c.yMin;
        const yMax = c.yMax;
        const xMin = c.xMin;
        const xMax = c.xMax;
        ctx.beginPath();
        ctx.lineWidth = "5";
        ctx.strokeStyle = mydict[c.classname];
        ctx.rect(xMin, yMin, xMax - xMin, yMax - yMin);
        //ctx.setLineDash([2, 5, 5, 15]);
        ctx.fillStyle = mydict[c.classname];
        ctx.font = "bold 17pt sans-serif";
        ctx.fillText(c.classname, xMin, yMin - 2);
        ctx.stroke();
      });
    };
    setCs([...newCs]);
  };

  // #region  DRAW ETIQUETA

  const drawObject = (c) => {
    let newCs = cs;
    let recovery = backup.filter((x) => x.classname == c.nombre);
    recovery.forEach((x) => {
      newCs.push(x);
    });
    newCs.push();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let image = new Image();
    image.src = urlImage;

    let mydict = {};

    newCs.forEach((c) => {
      if (typeof mydict[c.classname] === "undefined")
        mydict[c.classname] =
          "#" + Math.floor(Math.random() * 16777215).toString(16);
    });

    image.onload = function () {
      ctx.drawImage(image, 0, 0);
      newCs.forEach((c) => {
        const yMin = c.yMin;
        const yMax = c.yMax;
        const xMin = c.xMin;
        const xMax = c.xMax;
        ctx.beginPath();
        ctx.lineWidth = "5";
        ctx.strokeStyle = mydict[c.classname];
        ctx.rect(xMin, yMin, xMax - xMin, yMax - yMin);
        //ctx.setLineDash([2, 5, 5, 15]);
        ctx.fillStyle = mydict[c.classname];
        ctx.font = "bold 17pt sans-serif";
        ctx.fillText(c.classname, xMin, yMin - 2);
        ctx.stroke();
      });
    };
    setCs([...newCs]);
  };

  const updateVerdict = async () => {
    if (explicacion.length == 0) {
      return setError('por favor ingresa una explicación');
    }
    const data = {
      id: image.id,
      explicacion: explicacion
    };
    if(image.procesado > 0 ){

      const response = await Axios.patch('change-veredict', data)
      if (response.status == 200) {
        setMessage(response.data);
        setRefresh(refresh + 1);
      } else {
        setError('algo salió mal');
      }
    }else{
      setError('No se puede cambiar el veredicto por que esta imágen no esta procesada');
    }

  };

  useEffect(() => {
    getImage();
    getCoordinates();
  }, [id_im, refresh]);

  // #region  ZOOM OF IMAGE

  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <Head>
        <title>
          Detalle de imagen
        </title>
      </Head>

      <Card sx={{ margin: 3, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'solid 2px white', background: '#0033a1', borderRadius: 2 }}>
        <Typography style={{ color: 'white' }}>
          Detalles de imagen | Numero de imagen {id_im}
        </Typography>
        <img src={img.src} alt='logo-icon' style={{ width: '3%' }} />
      </Card>

      <Card sx={{ ml: 3, mr: 3, padding: 2, height: '80vh', border: 'solid 2px white', background: '#e4ecff57', borderRadius: 2, overflow: 'auto' }}>
        <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Box sx={{ width: '38%', minWidth: '300px' }}>
            <canvas
              id="myCanvas"
              width="640"
              height="640"
              style={{ borderRadius: 10, border: 'solid 2px white' }}
              ref={canvasRef}
            />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 3, width: '47em',  minWidth: '300px'}}>
            <Box sx={{ ml: 18, marginBottom: 3, width: '43%' , minWidth: '280px', marginLeft: 2 }}>
              <Card sx={{ padding: 2, height: '50vh', minHeight: '30vh', fontSize: 13 }}>
                <Typography style={{ color: '#0033a1', marginBottom: 3 }}>
                  Información de la imagen
                </Typography>
                <Typography style={{ color: 'gray' }}>
                  <span className="font-normal_2">{image.nombreVendedor}</span>
                </Typography>

                <Box >
                  <p className="font-negrilla">
                    Mision:{" "}
                    <span className="font-normal_2">{image && image.mision.nombre && image.mision.nombre}</  span>
                  </p>
                  <p className="font-negrilla">
                    Hora Captura:{" "}
                    <span className="font-normal_2">
                      {moment(image.fechaCaptura).format("h:mm a")}
                    </span>
                  </p>
                  <p className="font-negrilla">
                    Fecha Captura:{" "}
                    <span className="font-normal">
                      <span className="font-normal_2">{moment(image.fechaCaptura).format("D/MM/YYYY")}</span>
                    </span>
                  </p>
                  <p className="font-negrilla">
                    Procesado por IA:{" "}
                    <span className="font-normal_2">
                      {image.procesado ? "Procesado" : "Sin Procesar"}
                    </span>
                  </p>
                  <p className="font-negrilla">
                    Hora Procesada IA:{" "}
                    <span className="font-normal_2">
                      {moment(image.fechaProcesado).format("h:mm a")}
                    </span>
                  </p>
                  <p className="font-negrilla">
                    Fecha Procesada IA:{" "}
                    <span className="font-normal_2">
                      {moment(image.fechaProcesado).format("D/MM/YYYY")}
                    </span>
                  </p>
                  <p className="font-negrilla">
                    Regional:
                    <span className="font-normal_2">{image.nombreBodega}</span>
                  </p>
                  <p className="font-negrilla">
                    Codigo de bodega:{" "}
                    <span className="font-normal_2">{image.codBodega}</span>
                  </p>
                  <p className="font-negrilla">
                    Codigo Cliente:{" "}
                    <span className="font-normal_2">{image.clienteId}</span>
                  </p>
                  <p className="font-negrilla">
                    Nombre Cliente:{" "}
                    <span className="font-normal_2">{image.nombreCliente}</span>
                  </p>
                </Box>
              </Card>
            </Box>

            <Box sx={{ marginBottom: 3, '@media (max-width: 390px) and (max-height: 840px)': { width: '100%' }, marginLeft: 2 }}>
              <Card sx={{ padding: 2, width: '100%', height: '50vh', minWidth: '280px'}}>
                <Typography style={{ color: '#0033a1' }}>
                  Etiquetas
                </Typography>
                <Table sx={{ marginTop: 3 }}>
                  <thead>
                    <tr>
                      <th>Producto</th>
                      <th>Cantidad</th>
                      <th>Participación</th>
                      <th>Seleccionar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coordinates.map((c, i) => (
                      <tr key={i}>
                        <td className="text-center" style={{ color: 'black' }}>{c.nombre}</td>
                        <td className="text-center" style={{ color: 'black' }}>{c.count}</td>
                        <td className="text-center" style={{ color: 'black' }}>{c.participacion}</td>
                        <td className="text-center">
                          <input
                            type="checkbox"
                            checked={c.select}
                            onClick={(e) => {
                              let change = e.target.checked;
                              coordinates.map((co) => {
                                if (co.nombre == c.nombre) {
                                  co.select = e.target.checked;
                                }
                                return co;
                              });
                              setCoordinates([...coordinates]);
                              if (!change) {
                                deleteObject(c);
                              } else {
                                drawObject(c);
                              }
                            }}
                            data-toggle="toggle"
                            data-size="sm"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </Box>



            <Box sx={{ marginBottom: 3, width: '100%', marginLeft: 2 }}>
              <Card sx={{ padding: 2, height: '17vh' }}>
                <Typography style={{ color: '#0033a1', marginBottom: 3 }}>
                  Información de veredicto
                </Typography>

                <Box sx={{ marginTop: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
                  <button onClick={handleOpen} className="btn btn-primary">
                    Cambiar Veredicto
                  </button>

                  <span className='font-normal_2'>{image.explicacion === null ||
                    image.explicacion === '' ||
                    image.explicacion === ' ' ? "No tiene registo de explicación" : image.explicacion}
                  </span>
                </Box>
              </Card>
            </Box>

          </Box>
        </Box >
      </Card >

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="estructura">
          <div className="estructura-content">
            <h4>¿Cambiar veredicto?</h4>
            <p>¿Estás seguro de que quieres cambiar el veredicto de la imágen?</p>
            <TextField
              fullWidth
              label="ingresa una explicación"
              margin="normal"
              name="password"
              onChange={handleChange}
              type="text"
              value={explicacion}
              variant="outlined"
            />
            <div className="btn-veredict">
              <button className="btn btn-primary" onClick={updateVerdict}>Sí</button>
              <button className="btn btn-secondary" onClick={handleClose}>No</button>
            </div>
            <br />
            <Alerta message={message} setMessage={setMessage} error={error} setError={setError} />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default detalles;