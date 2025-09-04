import ModalCustom from '@/features/_global/components/Modal/Modal';
import { Tooltip } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import * as React from 'react';
import UpdateImageProduct from '../Form/UpdateImageProduct';
import useUpdateProductImage from '../../hooks/useUpdateProductImage';

const ModalUpdateImage = ({
    modalUpdate,
    setModalUpdate
}) => {
    const [fileRawList, setFileRawList] = React.useState<Blob[]>([]);

    const handleClose = () => {
        setModalUpdate({ id: 0, open: false })
        setFileRawList([])
    }


    const { mutateAsync } = useUpdateProductImage()

    const handleSubmit = async () => {

        if (fileRawList.length === 1) {
            const dataForm = new FormData();

            fileRawList.forEach((file) => {
                dataForm.append(`image`, file);
            });

            await mutateAsync({
                body: dataForm,
                id: modalUpdate.id
            })
            handleClose()
        }
    }
    return (
        <>

            <ModalCustom
                open={modalUpdate.open}
                onClose={handleClose}
            >

                <Box gap={2} display={'flex'} flexDirection={'column'}>

                    <Tooltip title="Upload image for product with extention jpg, jpeg, png max 3mb and max upload 1 files" arrow placement="right-end">
                        <Box>
                            <UpdateImageProduct setFileRawList={setFileRawList} />
                        </Box>
                    </Tooltip>
                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={fileRawList.length === 0 || fileRawList.length > 1}
                    >
                        Update
                    </Button>

                </Box>
            </ModalCustom>
        </>
    );
}

export default ModalUpdateImage