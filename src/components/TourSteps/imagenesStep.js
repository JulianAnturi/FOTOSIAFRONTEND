import FeedIcon from '@mui/icons-material/Feed';
import FavoriteIcon from '@mui/icons-material/Favorite';

export const ImageItems = [
    {
        content: <div><strong><h2>Misiones activas</h2></strong><p>Escoge la misión que contenga las imagenes que deseas ver.</p></div>,
        placement: 'right',
        target: '[data-tour-step-img="paso-1"]'
    },
    {
        content: <div><strong><h2>Fechas</h2></strong><p>Puedes tener un rango de fechas para poder buscar mas rapidamente tus misiones, actualmente se encuentra en el mes actual.</p></div>,
        placement: 'left',
        target: '[data-tour-step-img="paso-2"]'
    },
    {
        content: <div><strong><h2>Contenido</h2></strong><p>Aqui podrás ver todas la imagens que trndrás en los filtros seleccionados.</p></div>,
        placement: 'top',
        target: '[data-tour-step-img="paso-3"]'
    },
    {
        content: <div><strong><h2>Contenido de la imagen</h2></strong><p>Tendrás una veista rapida de que es lo que contiene la imagen en ese instante, di deseas ver mas contenido sobre la imagen debes presionar el icono de <FeedIcon /> o puedes darle corazon a la imagen que se marque como favorita <FavoriteIcon /></p></div>,
        placement: 'right',
        target: '[data-tour-step-img="paso-4"]'
    },
];

export const ImageDetailsItems = [
    {
        content: <div><strong><h2>Detalle image</h2></strong><p>Tendrás una vista detallada de la imagen que se esta renderizando.</p></div>,
        placement: 'center',
        target: '[data-tour-step-img-details="paso-initial"]'
    },
    {
        content: <div><strong><h2>Numero de imagen</h2></strong><p>Tendrás una vista rapida  de su numero de id de la imagen.</p></div>,
        placement: 'bottom',
        target: '[data-tour-step-img-details="paso-1"]'
    },
    {
        content: <div><strong><h2>Contenido de imagen</h2></strong><p>Aqui podrás ver de mejor manera la imagen que ha tomado el cliente y tambien tendrá marcada con etiquetas los productos que se ha reconcido.</p></div>,
        placement: 'right',
        target: '[data-tour-step-img-details="paso-2"]'
    },
    {
        content: <div><strong><h2>Detalles</h2></strong><p>Tendrás una vista rapida del detalle de esta imagen, el cliente que ha tomado fotografia, de donde viene, su fecha procesada entre otras.</p></div>,
        placement: 'left',
        target: '[data-tour-step-img-details="paso-3"]'
    },
    {
        content: <div><strong><h2>Etiquetas</h2></strong><p>Podrás ver la lista de lso productos reconocidos por (IA) te dira cual es el porcentaje de participacion en la imagen y tambien sus cantidades, en el caso que el nombre no sea visible a simple vista acerca el cursor en el nombre</p></div>,
        placement: 'right',
        target: '[data-tour-step-img-details="paso-4"]'
    },
    {
        content: <div><strong><h2>Cambio de veredicto</h2></strong><p>Tendrás la capacidad de poder cambiar el veredicto de dicha imagen, esto sera relejado en el dashboard y quien ha hecho un cambio manual.</p></div>,
        placement: 'top',
        target: '[data-tour-step-img-details="paso-5"]'
    },
];