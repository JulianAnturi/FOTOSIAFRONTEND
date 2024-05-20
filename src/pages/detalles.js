import { Box, Card } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import Axios from '../config/axios';
import HeaderImage from '../components/image/Header';
import ImageInfo from '../components/image/ImageInfo';
import CoordinatesList from '../components/image/CoordinatesList';
import VeredictModal from '../components/image/VeredictModal';
const detalles = (props) => {
  let id_im = parseInt(localStorage.getItem("id-Im"));

  const [image, setImage] = useState("");
  const [urlImage, setUrlImage] = useState("");
  const [cs, setCs] = useState([]);
  const [backup, setBackup] = useState([]);
  const [newList, setNewList] = useState([]);
  const [coordinates, setCoordinates] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const canvasRef = useRef(null);
  const [dataCoordinates, setDataCoordinates] = useState([]);


  const getImage = async () => {
    try {
      const response = await Axios.get(`imagenes-detalles/${id_im}`)
      const data = await response.data
      setDataCoordinates(data.coordinates)
      console.log(data.coordinates);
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
        console.log(mydict[c.classname]);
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

      // getCoordinates(data.coordinates)

    } catch (error) {
      console.error(error);
    }
  };

  const getCoordinates = async () => {
    try {
      const response = await Axios.get(`coordenadas/${id_im}`)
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
    if (image.procesado > 0) {

      const response = await Axios.patch('change-veredict', data)
      if (response.status == 200) {
        setMessage(response.data);
        setRefresh(refresh + 1);
      } else {
        setError('algo salió mal');
      }
    } else {
      setError('No se puede cambiar el veredicto por que esta imágen no esta procesada');
    }

  };


  useEffect(() => {
    getCoordinates();
    getImage();
  }, [id_im, refresh]);

  return (
    <>
      <HeaderImage title='detalle de imagen' id={id_im} />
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
          <Box sx={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 3, width: '47em', minWidth: '300px' }}>
            <Box sx={{ ml: 18, marginBottom: 3, width: '43%', minWidth: '280px', marginLeft: 2 }}>
              <ImageInfo image={image} />
            </Box>
            <CoordinatesList
              coordinates={coordinates}
              setCoordinates={setCoordinates}
              canvasRef={canvasRef}
              cs={cs}
              deleteObject={deleteObject}
              drawObject={drawObject}
            />
            <VeredictModal
              image={image}
              refresh={refresh}
              setRefresh={setRefresh}
            />
          </Box>
        </Box >
      </Card >
    </>
  );
};

export default detalles;