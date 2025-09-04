import { Stack, TextField } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { actionProductAtom, initialActionProductAtom } from '@/core/state/store';
import ModalCustom from '@/features/_global/components/Modal/Modal';
import { useAtom } from 'jotai';
import useUpdateStockProduct from '../../hooks/useUpdateStockProduct';

const ModalUpdateStockProduct = () => {
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const [inputStock, setInputStock] = React.useState(0);

    const { mutateAsync } = useUpdateStockProduct()

    const [actionProduct, setActionProduct] = useAtom(actionProductAtom)

    const handleCloseModal = () => {
        handleClose()
        setActionProduct({ type: '', payload: initialActionProductAtom })
    }

    const handleSubmit = async () => {

        if (actionProduct.type === 'update-stock') {
            await mutateAsync({
                id: Number(actionProduct.payload?.id),
                body: {
                    jumlah: inputStock
                }
            })
        }

        handleCloseModal()
    }


    React.useEffect(() => {
        if (actionProduct.type === 'update-stock') {
            handleOpen()
            setInputStock(actionProduct.payload?.stok.jumlah)
        }
    }, [actionProduct.type])

    return (
        <>


            <ModalCustom
                open={open}
                onClose={handleCloseModal}
            >

                <Box gap={2} display={'flex'} flexDirection={'column'}>
                    <Typography variant="h5" fontWeight='bold' component="h2">
                        Update Stock {actionProduct.payload?.nama}
                    </Typography>

                    <Stack spacing={3}>
                        <TextField
                            fullWidth
                            value={inputStock}
                            size='small'
                            type="text"
                            label={"Stock" + " " + actionProduct.payload?.kode}
                            onChange={(e) => setInputStock(Number(e.target.value))}
                        />
                    </Stack>

                    <Button variant="contained" onClick={handleSubmit}>Update</Button>

                </Box>



            </ModalCustom>
        </>
    );
}

export default ModalUpdateStockProduct
