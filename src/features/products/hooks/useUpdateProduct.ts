import { categoryServices } from '@/core/services/category-service';
import { useMutation } from '@tanstack/react-query';
import useGetCategory from './useGetCategory';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { snackbarAtom } from '@/core/state/store';
import useGetProducts from './useGetProducts';
import { productsServices } from '@/core/services/product-service';

interface MutationVariables {
    body: any,
    id: number
}

const useUpdateProduct = () => {
    const { refetch } = useGetProducts()

    const setOpenSnackbar = useSetAtom(snackbarAtom)

    const mutation = useMutation({
        mutationKey: ["update product"],
        mutationFn: ({ body, id }: MutationVariables) => {
            return productsServices.update({
                body,
                path: id
            })
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            refetch()
            setOpenSnackbar({ open: true, message: res.message, severity: "success" })
        },
    });

    return mutation;
}


export default useUpdateProduct