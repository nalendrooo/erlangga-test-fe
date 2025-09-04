import { categoryServices } from '@/core/services/category-service';
import { useMutation } from '@tanstack/react-query';
import useGetCategory from './useGetCategory';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { snackbarAtom } from '@/core/state/store';

interface MutationVariables {
    body: {
        nama: string
    }
}

const useCreateCategory = () => {
    const { refetch } = useGetCategory()

    const setOpenSnackbar = useSetAtom(snackbarAtom)

    const mutation = useMutation({
        mutationKey: ["create category"],
        mutationFn: ({ body }: MutationVariables) => {
            return categoryServices.create({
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


export default useCreateCategory