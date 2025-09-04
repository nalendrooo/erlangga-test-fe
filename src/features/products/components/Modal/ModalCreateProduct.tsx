import { actionProductAtom, initialActionProductAtom } from '@/core/state/store';
import ModalCustom from '@/features/_global/components/Modal/Modal';
import plusFill from '@iconify/icons-eva/plus-fill';
import { Icon } from '@iconify/react';
import { FormControl, InputLabel, MenuItem, Select, Stack, TextField, Tooltip } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Form, FormikProvider, useFormik } from 'formik';
import { useAtom } from 'jotai';
import * as React from 'react';
import useCheckCodeProduct from '../../hooks/useCheckCodeProduct';
import useCreateProduct from '../../hooks/useCreateProduct';
import useGetCategory from '../../hooks/useGetCategory';
import useUpdateProduct from '../../hooks/useUpdateProduct';
import useUploadProductImage from '../../hooks/useUploadProductImage';
import { ProductSchema } from '../../schema';
import UploadImageProduct from '../Form/UploadImageProduct';

const ModalCreateProduct = () => {
    const [open, setOpen] = React.useState(false);

    const { data, isLoading } = useGetCategory()

    const { mutateAsync: mutateAsyncCreateProduct } = useCreateProduct()
    const { mutateAsync: mutateAsyncUpdateProduct } = useUpdateProduct()
    const { mutateAsync: mutateAsyncUploadProductImage } = useUploadProductImage()

    const [initialValues, setInitialValues] = React.useState({
        kode: '',
        nama: '',
        kategoriId: '',
        stok: '',
    });


    const [actionProduct, setActionProduct] = useAtom(actionProductAtom)

    const [fileRawList, setFileRawList] = React.useState<Blob[]>([]);
    const [errorCode, setErrorCode] = React.useState('')

    const handleResetInitialValues = () => {
        setInitialValues({
            kode: '',
            nama: '',
            kategoriId: '',
            stok: '',
        });
    }

    const handleOpen = () => {
        setActionProduct({ type: 'create', payload: initialActionProductAtom })
    }

    const handleClose = () => {
        setOpen(false);
        setActionProduct({ type: '', payload: initialActionProductAtom })
        handleResetInitialValues()
        setErrorCode('')
    };

    React.useEffect(() => {
        const typeOpenModal = ['create', 'update'].includes(actionProduct.type)
        if (typeOpenModal) {
            setOpen(true)
        }
    }, [actionProduct])

    const handleSubmit = async (value) => {

        if (actionProduct.type === 'create') {
            const data = await mutateAsyncCreateProduct({
                body: {
                    kode: value.kode,
                    nama: value.nama,
                    kategoriId: value.kategoriId,
                    stok: Number(value.stok),
                }
            })

            const dataForm = new FormData();

            fileRawList.forEach((file) => {
                dataForm.append(`image`, file);
            });

            await mutateAsyncUploadProductImage({
                body: dataForm,
                id: data.data.id
            })

            setFileRawList([])

        } else if (actionProduct.type === 'update') {
            await mutateAsyncUpdateProduct({
                body: {
                    nama: value.nama,
                    kode: value.kode,
                    kategoriId: value.kategoriId,
                },
                id: Number(actionProduct.payload.id)
            })
        }

        handleClose()
        setErrorCode('')
        formik.resetForm()
        handleResetInitialValues()
    }

    React.useEffect(() => {
        if (actionProduct.type === 'update') {
            setInitialValues({
                kode: actionProduct.payload.kode,
                nama: actionProduct.payload.nama,
                kategoriId: actionProduct.payload.kategori.id,
                stok: actionProduct.payload.stok.jumlah as unknown as string,
            });
        }
    }, [actionProduct]);

    const formik = useFormik({
        initialValues,
        validationSchema: ProductSchema,
        onSubmit: handleSubmit,
        enableReinitialize: true
    })

    const { data: isCheckCode, isFetched } = useCheckCodeProduct({
        kode: formik.values.kode,
        enabled: !!formik.values.kode,
        id: Number(actionProduct.payload?.id)
    })



    React.useEffect(() => {
        if (!isFetched) return
        Boolean(isCheckCode.data) ? setErrorCode('Code already used') : setErrorCode('')
    }, [isCheckCode, isFetched])

    return (
        <>
            <Button
                variant="contained"
                onClick={handleOpen}
                startIcon={<Icon icon={plusFill} />}
            >
                New Product
            </Button>
            <ModalCustom
                open={open}
                onClose={handleClose}
            >
                <FormikProvider value={formik}>
                    <Form onSubmit={formik.handleSubmit} onReset={formik.handleReset}>
                        <Box gap={2} display={'flex'} flexDirection={'column'}>
                            <Typography variant="h5" fontWeight='bold' component="h2">
                                {actionProduct.type === 'create' ? 'Create' : 'Update'} Product
                            </Typography>


                            {actionProduct.type === 'create' && (
                                <Tooltip title="Upload image for product with extention jpg, jpeg, png max 3mb and max upload 3 files" arrow placement="right-end">
                                    <Box>
                                        <UploadImageProduct setFileRawList={setFileRawList} />
                                    </Box>
                                </Tooltip>
                            )}
                            <Stack spacing={3}>
                                <TextField
                                    fullWidth
                                    size='small'
                                    type="text"
                                    label="Code"
                                    value={formik.values.kode}
                                    onChange={(e) => {
                                        setErrorCode('')
                                        formik.setFieldValue('kode', e.target.value)
                                    }}
                                    error={!!errorCode || Boolean(formik.errors.kode)}
                                    helperText={errorCode || formik.errors.kode}
                                // error={codeUsed || Boolean(formik.errors.kode)}
                                // helperText={codeUsed ? 'Code already used' : formik.errors.kode}
                                />
                            </Stack>
                            <Stack spacing={3}>
                                <TextField
                                    fullWidth
                                    size='small'
                                    type="text"
                                    label="Name"
                                    name='nama'
                                    value={formik.values.nama}
                                    error={Boolean(formik.errors.nama)}
                                    helperText={formik.errors.nama}
                                    onChange={(e) => {
                                        formik.setFieldValue('nama', e.target.value)
                                    }}
                                />
                            </Stack>
                            <Stack spacing={3}>
                                <FormControl fullWidth >
                                    <InputLabel size='small' id="demo-simple-select-label">Category</InputLabel>
                                    <Select
                                        labelId="demo-simple-select-label"
                                        id="demo-simple-select"
                                        size='small'
                                        defaultValue={''}
                                        value={formik.values.kategoriId}
                                        onChange={(e) => {
                                            formik.setFieldValue('kategoriId', e.target.value)
                                        }}
                                        label="Category"
                                        name='kategoriId'
                                        error={Boolean(formik.errors.kategoriId)}
                                    >
                                        {!isLoading && data?.data.map((item) => (
                                            <MenuItem key={item.id} value={item.id}>{item.nama}</MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Stack>

                            {actionProduct.type === 'create' && (
                                <Box marginBlock={2}>
                                    <Tooltip title="Add stock in create product is optional" arrow placement="bottom-start">

                                        <Stack spacing={3}>
                                            <TextField
                                                fullWidth
                                                size='small'
                                                type="number"
                                                label="Stock"
                                                name='stok'
                                                value={formik.values.stok}
                                                onChange={(e) => formik.setFieldValue('stok', Number(e.target.value))}
                                                error={Boolean(formik.errors.stok)}
                                                helperText={formik.errors.stok}
                                            />
                                        </Stack>
                                    </Tooltip>
                                </Box>
                            )}

                            <Button variant="contained" type='submit'
                                disabled={
                                    !formik.dirty
                                    || Boolean(errorCode)
                                    || Boolean(Object.values(formik.errors).length > 0)
                                    || (actionProduct.type === 'create' ? fileRawList.length < 3 : false)
                                }
                            >
                                {actionProduct.type === 'create' ? 'Create' : 'Update'}
                            </Button>

                        </Box>
                    </Form>
                </FormikProvider>
            </ModalCustom>
        </>
    );
}

export default ModalCreateProduct
