import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    InputAdornment,
    SvgIcon, Typography
} from '@mui/material';
import { Search as SearchIcon } from '../icons/search';
import { Upload as UploadIcon } from '../icons/upload';
import { Download as DownloadIcon } from '../icons/download';
import { redirect } from 'next/dist/server/api-utils';
import Router from 'next/router';
import AddIcon from '@mui/icons-material/Add';
import InfoIcon from '@mui/icons-material/Info';

const redirectCreate = (url) => {
     Router.push(url);
}
export const Toolbar = ({title, subtitle, urlButton}) => (
    <Box sx={{ mt: 3 }}  >
        <Box
            sx={{
                alignItems: 'center',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                m: -1,
            }}
        >
            <Typography
                sx={{ m: 1 }}
                variant="h4"
            >
                {title}
            </Typography>
            <Box sx={{ m: 1 }}>

                <Button
                    color="primary"
                    variant="contained"
                    onClick={()=>redirectCreate(urlButton)}
                >
                <AddIcon/> Agregar {subtitle}
                </Button>
            </Box>
        </Box>
        <Box sx={{ mt: 3 }}>
            <Card>
                <CardContent>
                    <Box sx={{ maxWidth: 500 }}>
                        <TextField
                            fullWidth
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SvgIcon
                                            color="action"
                                            fontSize="small"
                                        >
                                            <SearchIcon />
                                        </SvgIcon>
                                    </InputAdornment>
                                )
                            }}
                            placeholder={`Buscar ${subtitle}`}
                            variant="outlined"
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    </Box>
);
