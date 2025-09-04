import { categoryServices } from '@/core/services/category-service';
import { useMutation } from '@tanstack/react-query';
import useGetCategory from './useGetCategory';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { snackbarAtom } from '@/core/state/store';

interface MutationVariables {
    body: {
        nama: string,
        id?: number | string
    }
}

const useUpdateCategory = () => {
    const { refetch } = useGetCategory()

    const setOpenSnackbar = useSetAtom(snackbarAtom)
    
    const mutation = useMutation({
        mutationKey: ["update category"],
        mutationFn: ({ body }: MutationVariables) => {
            return categoryServices.update({
                body: {
                    nama: body.nama
                },
                path: body.id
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


export default useUpdateCategory