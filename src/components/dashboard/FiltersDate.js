import TextField from '@mui/material/TextField';
import { Box } from '@mui/material';
const defaultStyles = {
    backdropFilter: `saturate(200%) blur(30px)`,
    px: 3,
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    width: '100%',
    height: 'auto',
    flexWrap: 'wrap',
    position: 'sticky',
    top: 0
};
export const FiltersDate = ({ startDate, setStartDate, endDate, setEndDate, justify , sx}) => {

    const combinedStyles = justify == 1 
    ? { ...defaultStyles, justifyContent: undefined, ...sx }
    : { ...defaultStyles, ...sx };




    const handleStartDateChange = (event) => {
        setStartDate(event.target.value);
    };
    const handleEndDateChange = (event) => {
        setEndDate(event.target.value);
    };

    return (
        <Box sx={combinedStyles}>
            <TextField
                id="start-date"
                label="Fecha de inicio"
                type="date"
                variant="outlined"
                value={startDate}
                onChange={handleStartDateChange}
                InputLabelProps={{
                    shrink: true,
                }}
            />
            <TextField

                id="end-date"
                label="Fecha de fin"
                type="date"
                variant="outlined"
                value={endDate}
                onChange={handleEndDateChange}
                InputLabelProps={{
                    shrink: true,
                }}
            />
        </Box>
    );
};
