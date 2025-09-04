import { categoryServices } from '@/core/services/category-service';
import { useMutation } from '@tanstack/react-query';
import useGetCategory from './useGetCategory';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { snackbarAtom } from '@/core/state/store';
import { productsServices } from '@/core/services/product-service';

interface MutationVariables {
    body: FormData
    id: number
}

const useUploadProductImage = () => {

    const setOpenSnackbar = useSetAtom(snackbarAtom)

    const mutation = useMutation({
        mutationKey: ["upload product image"],
        mutationFn: ({ body, id }: MutationVariables) => {
            return productsServices.uploadProductImage({
                body,
                path: id
            })
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            setOpenSnackbar({ open: true, message: res.message, severity: "success" })
        }
    });

    return mutation;
}


export default useUploadProductImage