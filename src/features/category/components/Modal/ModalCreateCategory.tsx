import { actionCategoryAtom, openModalCategoryAtom } from '@/core/state/store';
import ModalCustom from '@/features/_global/components/Modal/Modal';
import plusFill from '@iconify/icons-eva/plus-fill';
import { Icon } from '@iconify/react';
import { Stack, TextField } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useAtom } from 'jotai';
import * as React from 'react';
import useCreateCategory from '../../hooks/useCreateCategory';
import useUpdateCategory from '../../hooks/useUpdateCategory';

const ModalCreateCategory = () => {

    const [inputCategory, setInputCategory] = React.useState('');

    const mutationCreate = useCreateCategory();
    const mutationUpdate = useUpdateCategory();

    const [actionCategory, setActionCategory] = useAtom(actionCategoryAtom)

    const handleCloseModal = () => {
        setOpenModal(false)
        setActionCategory({ type: '', payload: { id: '', nama: '' } })
    }
    const handleSubmit = async () => {
        if (actionCategory.type === 'create') {

            await mutationCreate.mutateAsync({
                body: {
                    nama: inputCategory
                }
            })
        } else if (actionCategory.type === 'update') {
            await mutationUpdate.mutateAsync({
                body: {
                    id: actionCategory.payload?.id,
                    nama: inputCategory
                }
            })
        }

        handleCloseModal()
    }
    const [openModal, setOpenModal] = useAtom(openModalCategoryAtom)


    React.useEffect(() => {
        actionCategory.type === 'update' ? setInputCategory(actionCategory.payload?.nama) : setInputCategory('')
    }, [actionCategory])

    return (
        <>

            <Button
                variant="contained"
                onClick={() => {
                    setOpenModal(true)
                    setActionCategory({ type: 'create', payload: { id: '', nama: '' } })
                }}
                startIcon={<Icon icon={plusFill} />}
            >
                New Category
            </Button>

            <ModalCustom
                open={openModal}
                onClose={handleCloseModal}
            >
                <Box gap={2} display={'flex'} flexDirection={'column'}>
                    <Typography variant="h5" fontWeight='bold' component="h2">
                        {actionCategory.type === 'create' ? 'Create' : 'Update'} Category
                    </Typography>

                    <Stack spacing={3}>
                        <TextField
                            fullWidth
                            value={inputCategory}
                            size='small'
                            type="text"
                            label="Name"
                            onChange={(e) => setInputCategory(e.target.value)}
                        />
                    </Stack>

                    <Button variant="contained" disabled={!inputCategory} onClick={handleSubmit}>{actionCategory.type === 'create' ? 'Create' : 'Update'}</Button>

                </Box>


            </ModalCustom>
        </>
    );
}

export default ModalCreateCategory
