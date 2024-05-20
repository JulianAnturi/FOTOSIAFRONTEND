import { Card, Typography, Table, Box } from "@mui/material";
import { useRef } from "react";

export const CoordinatesList = ({coordinates, setCoordinates, deleteObject, drawObject}) => {

 /*  {
    // #region DeleteObject
  }
  const deleteObject = (c) => {
    let newCs = cs;
    newCs = newCs.filter((x) => x.classname != c.nombre);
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
  {
    // #region DrawObject
  }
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
  */ return (

    <Box sx={{ marginBottom: 3, '@media (max-width: 390px) and (max-height: 840px)': { width: '100%' }, marginLeft: 2 }}>
      <Card sx={{ padding: 2, width: '100%', height: '50vh', minWidth: '280px' }}>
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
  )
}

export default CoordinatesList;