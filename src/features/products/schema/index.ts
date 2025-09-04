import * as Yup from 'yup';

export const ProductSchema = Yup.object().shape({
    kode: Yup
        .string()
        .required('Code is required'),
    nama: Yup
        .string()
        .required('Nama is required')
        .min(2, 'Too Short!')
        .max(50, 'Too Long!'),
    kategoriId: Yup
        .number()
        .required('Category is required'),
    stok: Yup
        .number()
});