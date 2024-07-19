import { Card, Typography, Table, Box } from "@mui/material";
import { LightTooltip } from "../Helpers/Tooltip";

export const CoordinatesList = ({ coordinates, setCoordinates, deleteObject, drawObject }) => {

  return (

    <Box sx={{ marginBottom: 3, '@media (max-width: 390px) and (max-height: 840px)': { width: '100%' }, marginLeft: 2 }}>
      <Card sx={{ padding: 2, width: '100%', height: '50vh', minWidth: '280px' }} data-tour-step-img-details="paso-4">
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
                 <LightTooltip title={c.nombre} placement="left">
                  <td style={{ color: 'black' }}>  {c.nombre.substring(0, 10)}</td>
                </LightTooltip> 

                {/* <td className="text-center" style={{ color: 'black' }} title={c.nombre}>{c.nombre.substring(0, 10) + (c.nombre.length > 10 ? "..." : "")}</td> */}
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