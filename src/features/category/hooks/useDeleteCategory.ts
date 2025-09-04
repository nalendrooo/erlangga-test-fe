import { categoryServices } from '@/core/services/category-service';
import { snackbarAtom } from '@/core/state/store';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import useGetCategory from './useGetCategory';

interface MutationVariables {
    id: number
}

const useDeleteCategory = () => {
    const { refetch } = useGetCategory()

    const setOpenSnackbar = useSetAtom(snackbarAtom)
    const mutation = useMutation({
        mutationKey: ["delete category"],
        mutationFn: ({ id }: MutationVariables) => {
            return categoryServices.delete({ id })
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


export default useDeleteCategory