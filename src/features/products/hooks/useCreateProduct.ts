import { productsServices } from '@/core/services/product-service';
import { snackbarAtom } from '@/core/state/store';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import useGetProducts from './useGetProducts';

interface MutationVariables {
    body: {
        kode: string
        nama: string
        kategoriId: number
        stok: number
    }
}

const useCreateProduct = () => {
    const { refetch } = useGetProducts()

    const setOpenSnackbar = useSetAtom(snackbarAtom)

    const mutation = useMutation({
        mutationKey: ["create product"],
        mutationFn: ({ body }: MutationVariables) => {
            return productsServices.create({
                body
            })
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            refetch()
            setOpenSnackbar({ open: true, message: res.message, severity: "success" })
        }
    });

    return mutation;
}


export default useCreateProduct