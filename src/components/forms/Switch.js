import * as React from 'react';
import { theme } from '../../theme';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';


/**
 *
 * @param {string} label Es el encabezado que va a tener el elemento.
 * @param {fn} clickFunction Es la función que va a ejecutar el botón cuando se active.
 * @returns
 */
export default function FormSwitch({ label, clickFunction, enabled }) {
  if (enabled)
    return (
      <FormGroup>
        <FormControlLabel
          sx={{
            '& .MuiSwitch-switchBase': {
              color: theme.palette.primary.main,
              '&:hover': {
                backgroundColor: 'rgba(0, 51, 161, 0.08)', // Ajusta el color de hover para el estado desactivado
              },
            },
            '& .MuiSwitch-switchBase.Mui-checked': {
              color: theme.palette.error.main,
              '&:hover': {
                backgroundColor: 'rgba(209, 67, 67, 0.08)', // Ajusta el color de hover para el estado activado
              },
            },
            '& .MuiSwitch-switchBase + .MuiSwitch-track': {
              backgroundColor: theme.palette.primary.main,
            },
            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
              backgroundColor: theme.palette.error.main,
            },
          }}
          required control={<Switch defaultChecked={enabled ? 'true' : 'false'} dsx={{ marginX: 'auto' }} id='formSwitch' onChange={clickFunction} />} label={label} />

      </FormGroup>
    );
}
