import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';
import { useAtom } from 'jotai';
import { actionCategoryAtom } from '@/core/state/store';
import { Typography } from '@mui/material';
import useDeleteCategory from '../../hooks/useDeleteCategory';

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const ModalDeleteCategory = () => {
    const [open, setOpen] = React.useState(false);

    //   const handleClickOpen = () => {
    //     setOpen(true);
    //   };

    const [actionCategory, setActionCategory] = useAtom(actionCategoryAtom)
    const handleClose = () => {
        setOpen(false);
        setActionCategory({ type: '', payload: { id: '', nama: '' } })
    };



    React.useEffect(() => {
        if (actionCategory.type === 'delete') {
            setOpen(true)
        }
    }, [actionCategory])


    const mutation = useDeleteCategory();

    const handleSubmit = async () => {
        if (actionCategory.type === 'delete') {
            await mutation.mutateAsync({ id: Number(actionCategory.payload.id) })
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
                <DialogTitle>Yakin ingin menghapus kategori <span style={{ fontWeight: 'bold' }}>{actionCategory.payload.nama} ?</span></DialogTitle>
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


export default ModalDeleteCategory