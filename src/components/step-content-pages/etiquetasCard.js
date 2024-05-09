import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SkipNextIcon from '@mui/icons-material/SkipNext';

export default function EtiquetasCard({ handleCheckboxChange, etiquetasSeleccionadas, etiquetas, item, setEtiquetasSeleccionadas }) {
    const theme = useTheme();
    const isSelected = etiquetasSeleccionadas.includes(item.id);

    const handleCardClick = () => {
        setEtiquetasSeleccionadas((prevEtiquetasSeleccionadas) =>
            isSelected
                ? prevEtiquetasSeleccionadas.filter((selectedId) => selectedId !== item.id)
                : [...prevEtiquetasSeleccionadas, item.id]
        );
    };
    return (

        <Card sx={{
            display: 'flex',
            minWidth: 340,
            cursor: 'pointer',
            border: isSelected ? '2px solid #460BAD' : 'none',
            textTransform: 'capitalize'
        }}
            onClick={handleCardClick}
        >
            <CardMedia
                component="img"
                sx={{ width: 151 }}
                image={item.url}
                alt={item.nombre}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flex: '1 0 auto' }}>
                    <Typography component="div" variant="h5">
                        {item.nombre}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" component="div">
                        {/* {(item.created_at.slice(0, '-17'))} */}
                        {item.created_at == null ? '' :item.created_at.slice(0, '-17') }
                    </Typography>
                </CardContent>

            </Box>
        </Card>
    );
}
