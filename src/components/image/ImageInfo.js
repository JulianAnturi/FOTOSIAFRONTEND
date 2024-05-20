
import { Card, Typography, Box } from "@mui/material";
import moment from "moment";
const ImageInfo = ({image}) => {

    return (
        <>

            <Card sx={{ padding: 2,  height: '50vh', minHeight: '30vh', fontSize: 13 }}>
                <Typography style={{ color: '#0033a1', marginBottom: 3 }}>
                    Información de la imágen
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
                        Regional:{" "}
                         <span className="font-normal_2">{image && image.users && image.users.regional && image.users.regional}</span> 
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
        </>
    )
}

export default ImageInfo;