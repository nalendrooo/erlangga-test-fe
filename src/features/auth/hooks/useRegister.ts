import { usersServices } from '@/core/services/users-service';
import { snackbarAtom } from '@/core/state/store';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { useNavigate } from 'react-router-dom';

interface MutationVariables {
    body: {
        email: string
        nama: string
        password: string
    }
}

const useRegister = () => {

    const setOpenSnackbar = useSetAtom(snackbarAtom)
    const navigate = useNavigate()

    const mutation = useMutation({
        mutationKey: ["register"],
        mutationFn: ({ body }: MutationVariables) => {
            return usersServices.register({
                body
            })
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            navigate('/login', { replace: true })
            setOpenSnackbar({ open: true, message: 'Register success', severity: "success" })
        }
    });

    return mutation;
}


export default useRegister