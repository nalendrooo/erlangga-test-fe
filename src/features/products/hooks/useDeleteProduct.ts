import { productsServices } from '@/core/services/product-service';
import { snackbarAtom } from '@/core/state/store';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import useGetProducts from './useGetProducts';

interface MutationVariables {
    id: number
}

const useDeleteProduct = () => {
    const { refetch } = useGetProducts()

    const setOpenSnackbar = useSetAtom(snackbarAtom)
    const mutation = useMutation({
        mutationKey: ["delete product"],
        mutationFn: ({ id }: MutationVariables) => {
            return productsServices.delete({ id })
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            refetch()
            setOpenSnackbar({ open: true, message: res.message, severity: "success" })
        },
        onError: (res: any) => {
            setOpenSnackbar({ open: true, message: res?.response.data.error.message, severity: "error" })
        }
    });

    return mutation;
}


export default useDeleteProduct