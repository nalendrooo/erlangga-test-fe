import { snackbarAtom } from '@/core/state/store';
import { Alert, AlertColor, Snackbar, SnackbarCloseReason } from '@mui/material';
import { useAtom } from 'jotai';
import React from 'react';


const SnackbarContainer = () => {
    const [openSnackbar, setOpenSnackbar] = useAtom(snackbarAtom);
    const handleClose = (
        event?: React.SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpenSnackbar({
            open: false,
            message: '',
            severity: 'success',
        })
    };
    return (
        <Snackbar open={openSnackbar.open} autoHideDuration={6000} onClose={handleClose}>
            <Alert
                onClose={handleClose}
                severity={openSnackbar.severity as AlertColor}
                variant="filled"
                sx={{ width: '100%' }}
            >
                {openSnackbar.message}
            </Alert>
        </Snackbar>
    )
}

export default SnackbarContainer