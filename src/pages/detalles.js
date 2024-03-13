import Head from 'next/head';
// import NextLink from 'next/link';
// import Router from 'next/router';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
import { Box, Button, Card, Container, Grid, Link, Modal, Table, TextField, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import moment from 'moment/moment';


const detalles = (props) => {
  let id_im = parseInt(localStorage.getItem("id-Im"));

  //get values 
  const [image, setImage] = useState("");
  const [urlImage, setUrlImage] = useState("");

  const [cs, setCs] = useState([]);
  const [backup, setBackup] = useState([]);
  const [newList, setNewList] = useState([]);
  const [coordinates, setCoordinates] = useState([]);

  //referer
  const canvasRef = useRef(null);
  //binary
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const getImage = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/imagenes-detalles/${id_im}`)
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
        if (typeof mydict[c.className] === "undefined")
          mydict[c.className] =
            "#" + Math.floor(Math.random() * 16777215).toString(16);
      });

      setCs(cs);
      setBackup(cs);

      image.onload = function () {
        ctx.drawImage(image, 0, 0);
        cs.forEach((c) => {
          const ymin = c.ymin;
          const ymax = c.ymax;
          const xmin = c.xmin;
          const xmax = c.xmax;
          ctx.beginPath();
          ctx.lineWidth = "5";
          ctx.strokeStyle = mydict[c.className];
          ctx.rect(xmin, ymin, xmax - xmin, ymax - ymin);
          //ctx.setLineDash([2, 5, 5, 15]);
          ctx.fillStyle = mydict[c.className];
          ctx.font = "bold 10pt sans-serif";
          ctx.fillText(c.className, xmin, ymin - 2);
          ctx.stroke();
        });
      }

    } catch (error) {
      console.error(error);
    }
  };

  const getCoordinates = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/coordenadas/${id_im}`)
      let data = await response.data
      console.log(data);
      const newlist = data.filter(
        (x) => x.id == "TAPAS" || x.id == "PRECIOS" || x.id == "ARBOL"
      );
      setNewList(newlist);
      data = data.filter(
        (x) => x.id != "TAPAS" && x.id != "PRECIOS" && x.id != "ARBOL"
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
    newCs = newCs.filter((x) => x.className != c.id);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let image = new Image();
    image.src = urlImage;

    let mydict = {};

    newCs.forEach((c) => {
      if (typeof mydict[c.className] === "undefined")
        mydict[c.className] =
          "#" + Math.floor(Math.random() * 16777215).toString(16);
    });

    image.onload = function () {
      ctx.drawImage(image, 0, 0);
      newCs.forEach((c) => {
        const ymin = c.ymin;
        const ymax = c.ymax;
        const xmin = c.xmin;
        const xmax = c.xmax;
        ctx.beginPath();
        ctx.lineWidth = "5";
        ctx.strokeStyle = mydict[c.className];
        ctx.rect(xmin, ymin, xmax - xmin, ymax - ymin);
        //ctx.setLineDash([2, 5, 5, 15]);
        ctx.fillStyle = mydict[c.className];
        ctx.font = "bold 17pt sans-serif";
        ctx.fillText(c.className, xmin, ymin - 2);
        ctx.stroke();
      });
    };
    setCs([...newCs]);
  };

  const drawObject = (c) => {
    let newCs = cs;
    let recovery = backup.filter((x) => x.className == c.id);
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
      if (typeof mydict[c.className] === "undefined")
        mydict[c.className] =
          "#" + Math.floor(Math.random() * 16777215).toString(16);
    });

    image.onload = function () {
      ctx.drawImage(image, 0, 0);
      newCs.forEach((c) => {
        const ymin = c.ymin;
        const ymax = c.ymax;
        const xmin = c.xmin;
        const xmax = c.xmax;
        ctx.beginPath();
        ctx.lineWidth = "5";
        ctx.strokeStyle = mydict[c.className];
        ctx.rect(xmin, ymin, xmax - xmin, ymax - ymin);
        //ctx.setLineDash([2, 5, 5, 15]);
        ctx.fillStyle = mydict[c.className];
        ctx.font = "bold 17pt sans-serif";
        ctx.fillText(c.className, xmin, ymin - 2);
        ctx.stroke();
      });
    };
    setCs([...newCs]);
  };

  const updateVerdict = () => {
    // const data = {
    //   IdImage: image.id,
    //   IdUser: user.id,
    //   Update: image.verdict ? false : true,
    // };
    // Axios.put(`${UPDATE_VERDICT}${image.id}`, data)
    //   .then((res) => {
    //     toasted.notify(res.data.message);
    //     setUpdate(!update);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   })
    //   .finally(() => {
    //     handleClose();
    //   });
  };

  useEffect(() => {
    getImage();
    getCoordinates();
  }, [id_im]);

  return (
    <>
      <Head>
        <title>
          Detalle de imagen | Material Kit
        </title>
      </Head>
      <Box>
        <div className="contenedor-detalle">
          <div className="content-all-details-img">
            <div className="content-image-black">
              <div className="canvas-container">
                <canvas
                  id="myCanvas"
                  width="1024"
                  height="1024"
                  ref={canvasRef}
                  {...props}
                />
              </div>
            </div>

            <div className="content-datos-general">
              <div id="content-header">
                <h3> ← Detalles de imagen | Numero de imagen {id_im} </h3>
                {/* <img id="image-logo-details" src={LogoPostobon} alt="logo-postobon" /> */}
              </div>

              <div className="content-text-information">
                <div>
                  <h4>Lista de etiquetas</h4>
                  <div className="table-container">
                    <Table >
                      <thead>
                        <tr>
                          <th>Producto</th>
                          <th>Cantidad</th>
                          <th>Seleccionar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {coordinates.map((c, i) => (
                          <tr key={i}>
                            <td className="text-center">{c.id}</td>
                            <td className="text-center">{c.count}</td>
                            <td className="text-center">
                              {((c.count * 100) / handleTotal()).toFixed(1) + " %"}
                            </td>
                            <td className="text-center">
                              <input
                                type="checkbox"
                                checked={c.select}
                                onClick={(e) => {
                                  let change = e.target.checked;
                                  coordinates.map((co) => {
                                    if (co.id == c.id) {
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
                  </div>
                </div>

                <div className="content-text-information-client">
                  <div>
                    <h4>Infromación del cliente</h4>
                    <div className="content-information-client">
                      <Card className="content-text-card" sx={{ border: 'solid 2px #a975ff' }}>
                        <p className="font-negrilla">
                          Mision:
                          {/* <span className="font-normal">{image.mision.nombre}</span> */}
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
                          Vendedor:
                          <span className="font-normal_2">{image.nombreVendedor}</span>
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
                          <span className="font-normal_2  ">{image.nombreCliente}</span>
                        </p>
                      </Card>
                    </div>
                  </div>
                </div>

                <div className="content-veredict-text" style={{marginTop: 30}}>
                  <h4>Información detallada</h4>
                  <div >
                    <div id="content-card-options" >
                      <div className="content-veredict">
                        <b><p>Veredicto</p></b>
                        {/* <span
                        className={
                          (image.verdict === null && image.processed === 0
                            ? "-sinprocess"
                            : image.verdict
                              ? "-verdadero"
                              : "-falso")
                        }
                      >
                        {image.verdict === null && image.processed === 0
                          ? "Sin procesar"
                          : image.verdict
                            ? "Cumple"
                            : "No Cumple"}
                      </span> */}
                        <div className="col-sm">
                          <button onClick={handleOpen} className="btn btn-primary">
                            Cambiar Veredicto
                          </button>
                        </div>
                      </div>

                      <div className="content-veredict">
                        <div className="row">
                          <div className="content-details">
                            {/* {edit ? (
                            <>
                              <div class="form-group">
                                <textarea
                                  class="form-control rounded-0"
                                  id="exampleFormControlTextarea1"
                                  cols="25"
                                  rows="1"
                                  defaultValue={image.length > 0 ? image[0].explanation : 'Sin explicación'}
                                  onChange={(e) => setExplanation(e.target.value)}
                                ></textarea>
                              </div>
                            </>
                          ) : (
                            <p>
                              {" "}
                              {image.explanation}
                            </p>
                          )} */}
                            <div className="content-btn">
                              {/* {edit ? (
                              <div className="">
                                <button onClick={updateExplanation} className="btn btn-primary"> Guardar </button> 
                               <button onClick={() => { setEdit(false); }} className="btn btn-primary">Cancelar</button> 
                              </div>
                            ) : (
                              <div className="">
                                <button onClick={() => { setEdit(true); setExplanation(image.explanation); }} className="btn btn-primary btn-edit">Editar</button>
                              </div>
                            )} */}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="content-veredict">
                        <div className="row">
                          <div className="col-sm-9">
                            <p className="font-negrilla">
                              Fecha modificación
                            </p>
                            <span className="font-normal_2">{moment(image.updated_at).format("h:mm a")} </span>
                            <span className="font-normal_2">{moment(image.updated_at).format("D/MM/YYYY")}</span>
                            {/* <p className="font-negrilla">
                              Usuario
                            </p> */}
                            {/* <span className="font-normal_2">{image.updataUser}</span> */}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Box>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="estructura">
          <div className="estructura-content">
            <h4>¿Cambiar veredicto?</h4>
            <p>¿Estás seguro de que quieres cambiar el veredicto de la imagen?</p>
            <div className="btn-veredict">
              <button className="btn btn-primary" onClick={updateVerdict}>Sí</button>
              <button className="btn btn-secondary" onClick={handleClose}>No</button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default detalles;
