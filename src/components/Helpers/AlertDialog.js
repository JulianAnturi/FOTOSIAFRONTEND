import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import DoDisturbOnIcon from '@mui/icons-material/DoDisturbOn';

/**
 *este componente sirve para agregar dialogos a las vistas de cancelar/aceptar, si desea agregar un children que sea un texto puede copiar y pegar las siguientes 5 lineas.
*           <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    {children}
                </DialogContentText>
            </DialogContent>
 * @param {string} action aquí va el nombre de la acción que se quiere hacer (eliminar, guardar, desactivar, etc).
 * @param {string} title aquí va el título del dialogo.
 * @param {string} children aquí va el cuerpo del dialogo.
 * @param {function} handleAction esta es la acción que se logra si se da click en aceptar.
 * @param {string} actionButton Nombre del botón principal. 
 * @param {string} color color del botón. 
 * @param {string} icon icono del botón. 
 *    
 * @returns retorna acción programada. 
 */
export default function AlertDialog({ title, handleAction, children = null, actionButton, color, icon }) {
    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = (param) => {
        setOpen(false);
        if (param == 1) {
            handleAction()
        }
    };

    return (
        <React.Fragment>
            <Button size='small' variant="contained" color={color} onClick={handleClickOpen} autoFocus>
                {icon} {actionButton}
            </Button>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    {title}
                </DialogTitle>
                {children && children}
                <DialogActions>
                    <Button size='small' variant='contained' color='primary' onClick={() => handleClose(1)} autoFocus>
                        {icon} {actionButton}
                    </Button>
                    <Button size='small' variant='contained' color='error' onClick={handleClose}> <DoDisturbOnIcon/> Cancelar</Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}