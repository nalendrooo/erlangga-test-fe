import { categoryServices } from '@/core/services/category-service';
import { useMutation } from '@tanstack/react-query';
import useGetCategory from './useGetCategory';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { snackbarAtom } from '@/core/state/store';
import { productsServices } from '@/core/services/product-service';
import useGetDetailProducts from './useGetDetailProduct';

interface MutationVariables {
    body: FormData
    id: number
}

const useUpdateProductImage = () => {
    const { refetch } = useGetDetailProducts()
    const setOpenSnackbar = useSetAtom(snackbarAtom)

    const mutation = useMutation({
        mutationKey: ["update product image"],
        mutationFn: ({ body, id }: MutationVariables) => {
            return productsServices.updateProductImage({
                body,
                path: id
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


export default useUpdateProductImage