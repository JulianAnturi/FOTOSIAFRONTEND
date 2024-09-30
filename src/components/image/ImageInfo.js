
import { Card, Typography, Box } from "@mui/material";
import moment from "moment";
const ImageInfo = ({ image }) => {

    return (
        <>
            <Card sx={{ padding: 2,  height: '50vh', minHeight: '30vh', fontSize: 13 }} data-tour-step-img-details="paso-3">

                <Typography style={{ color: '#0033a1', marginBottom: 3 }}>
                    Información de la imagen
                </Typography>
                <Typography style={{ color: 'gray' }}>
                    <span className="font-normal_2">{image.nombreVendedor}</span>
                    <span className="font-normal_2">{image.nombreCliente}</span>
                </Typography>

                <Box >
                    <p className="font-negrilla">
                        Mision:{" "}
                        <span className="font-normal_2">{image.nombre && image.mision.nombre && image.mision.nombre}</  span>
                    </p>
                    <p className="font-negrilla">
                        Hora Captura:{" "}
                        <span className="font-normal_2">
                            {image.fechaCaptura
                                ? moment(image.fechaCaptura).format("h:mm a")
                                : "Hora no proporcionada"}
                        </span>
                    </p>
                    <p className="font-negrilla">
                        Fecha Captura:{" "}
                        <span className="font-normal_2">
                            {image.fechaCaptura
                                ? moment(image.fechaCaptura).format("D/MM/YYYY")
                                : "Fecha no proporcionada"}
                        </span>
                    </p>
                    <p className="font-negrilla">
                        Procesado por IA:{" "}
                        <span className="font-normal_2">
                            {image.procesado === 1 ? "Procesado" : "Sin Procesar"}
                        </span>
                    </p>
                    <p className="font-negrilla">
                        Hora Procesada IA:{" "}
                        <span className="font-normal_2">
                            {image.fechaProcesado
                                ? moment(image.fechaProcesado).format("h:mm a")
                                : "Hora no proporcionada"}
                        </span>
                    </p>
                    <p className="font-negrilla">
                        Fecha Procesada IA:{" "}
                        <span className="font-normal_2">
                            {image.fechaProcesado
                                ? moment(image.fechaProcesado).format("D/MM/YYYY")
                                : "Fecha no proporcionada"}
                        </span>
                    </p>
                    <p className="font-negrilla">
                        Código vendedor:{" "}
                        <span className="font-normal_2">
                            {image.vendedorId && image.vendedorId}
                        </span>
                    </p>
                    {/* <p className="font-negrilla">
                        Regional:{" "}
                        <span className="font-normal_2">{image && image.users && image.users.regional && image.users.regional}</span>
                    </p> */}
                       {/* <p className="font-negrilla">
                        Código de bodega:{" "}
                        <span className="font-normal_2">{image.codBodega}</span>
                    </p> */}
                    <p className="font-negrilla">
                        Código cliente:{" "}
                        <span className="font-normal_2">{image.clienteId}</span>
                    </p>
                    <p className="font-negrilla">
                        Nombre cliente:{" "}
                        <span className="font-normal_2">{image.nombreCliente}</span>
                    </p>
                </Box>
            </Card>
        </>
    )
}

export default ImageInfo;