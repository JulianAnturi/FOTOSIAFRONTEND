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

const detailsImage = (props) => {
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
  useEffect(() => {

  }, [explicacion]);

  const getImage = async () => {
    try {
      const response = await axios.get(`${API}imagenes-detalles/${id_im}`)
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
    const response = await Axios.patch('change-veredict', data)
    if (response.status == 200) {
      setMessage(response.data);
      setRefresh(refresh + 1);
    } else {
      setError('algo salió mal')
    }

  };

  useEffect(() => {
    getImage();
    getCoordinates();
  }, [id_im, refresh]);

  return (
    <>
      <Head>
        <title>
          Detalle de imagen 2
        </title>
      </Head>
      <Card sx={{ margin: 3, padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: 'solid 2px white', background: '#0033a1', borderRadius: 2}}>
        <Typography style={{ color: 'white' }}>
          Detalles de imagen | Numero de imagen {id_im}
        </Typography>
        <img src={img.src} alt='logo-icon' style={{ width: '3%' }} />
      </Card>
      <Card sx={{ ml: 3, mr: 3, padding: 2, height: '80vh', border: 'solid 2px white', background: '#e4ecff57',  borderRadius: 2}}>
        
        {/* <Box sx={{ marginBottom: 3, height: '1vh' }}>
          <Typography style={{ color: '#0033a1' }}>
            Contenido de la imagen
          </Typography>
        </Box> */}

        <Box sx={{ width: '40%' }}>
          <canvas
            id="myCanvas"
            width="640"
            height="640"
            style={{ borderRadius: 10, border: 'solid 2px white', }}
            ref={canvasRef}
          />
        </Box>
      </Card>
    </>
  );
};

export default detailsImage;