import React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import PropTypes from 'prop-types';

function ModalViideo({ openDialog, handleCloseDialog, dialogContent }) {

    return (
        <Dialog
            open={openDialog}
            onClose={handleCloseDialog}
            aria-labelledby="customized-dialog-title"
            aria-describedby="customized-dialog-description"
            sx={{
                bgcolor: 'background.paper',
                backgroundColor: 'rgb(0 0 0 / 0%)',
                backdropFilter: 'blur(3px)',
                '& .MuiDialog-container': {
                    '& .MuiPaper-root': {
                        borderRadius: '16px',
                border: 'solid 2px blue',

                    }
                }
            }}>
            <DialogTitle id="alert-dialog-title">
                {"Explicación de modelo"}
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    {dialogContent && (
                        <iframe
                        style={{borderRadius: '16px', left: 0}}
                            width="560"
                            height="315"
                            src={dialogContent  }
                            title="Video del modelo"
                            frameborder="0"
                            allowfullscreen
                        ></iframe>
                    )}
                    {!dialogContent && <p>Video del modelo</p>}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleCloseDialog}
                    style={{ color: "white", background: "red", textTransform: "initial" }}
                >
                    Cerrar
                </Button>
            </DialogActions>
        </Dialog>
    );
}

ModalViideo.propTypes = {
    openDialog: PropTypes.bool.isRequired,
    handleCloseDialog: PropTypes.func.isRequired,
    dialogContent: PropTypes.string,
};

export default ModalViideo;