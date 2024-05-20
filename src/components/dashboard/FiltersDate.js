import React, { useState } from 'react';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';

let styles = {
    backdropFilter: `saturate(200%) blur(30px)`,
    py: 2,
    px: 3,
    marginTop: '1px',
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
}

export const FiltersDate = ({ startDate, setStartDate, endDate, setEndDate }) => {

    const handleStartDateChange = (event) => {
        setStartDate(event.target.value);
    };
    const handleEndDateChange = (event) => {
        setEndDate(event.target.value);
    };

    return (
        <Card sx={styles}>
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
        </Card>
    );
};
