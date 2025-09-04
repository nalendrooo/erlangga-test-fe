import { actionProductAtom, initialActionProductAtom } from '@/core/state/store';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import { useAtom } from 'jotai';
import * as React from 'react';
import useDeleteProduct from '../../hooks/useDeleteProduct';

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const ModalDeleteProduct = () => {
    const [open, setOpen] = React.useState(false);


    const [actionProduct, setActionProduct] = useAtom(actionProductAtom)
    const handleClose = () => {
        setOpen(false);
        setActionProduct({ type: '', payload: initialActionProductAtom })
    };


    React.useEffect(() => {
        if (actionProduct.type === 'delete') {
            setOpen(true)
        }
    }, [actionProduct])


    const mutation = useDeleteProduct();

    const handleSubmit = async () => {
        if (actionProduct.type === 'delete') {
            await mutation.mutateAsync({ id: Number(actionProduct.payload.id) })
        }
        handleClose()
    }

    return (
        <React.Fragment>
            <Dialog
                open={open}
                TransitionComponent={Transition}
                keepMounted
                onClose={handleClose}
                aria-describedby="alert-dialog-slide-description"
            >
                <DialogTitle>Yakin ingin menghapus kategori <span style={{ fontWeight: 'bold' }}>{actionProduct.payload.nama} ?</span></DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-slide-description">
                        Kategori tidak bisa dikembalikan, anda akan menghapus kategori ini dari database.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button variant='contained' color='error' onClick={handleSubmit}>Ya, Hapus</Button>
                </DialogActions>
            </Dialog>
        </React.Fragment>
    );
}


export default ModalDeleteProduct