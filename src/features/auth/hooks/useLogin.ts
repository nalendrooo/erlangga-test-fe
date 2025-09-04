import { usersServices } from '@/core/services/users-service';
import { snackbarAtom } from '@/core/state/store';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { useNavigate } from 'react-router-dom';

interface MutationVariables {
    body: {
        email: string
        password: string
    }
}

const useLogin = () => {

    const setOpenSnackbar = useSetAtom(snackbarAtom)
    const navigate = useNavigate()

    const mutation = useMutation({
        mutationKey: ["login"],
        mutationFn: ({ body }: MutationVariables) => {
            return usersServices.login({
                body
            })
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            navigate('/dashboard', { replace: true })
            localStorage.setItem('auth', res.data.token);
            setOpenSnackbar({ open: true, message: 'Login success', severity: "success" })
        },

        onError: (res: any) => {
            console.log(res.response.data.error.message)
            setOpenSnackbar({ open: true, message: res.response.data.error.message, severity: "error" })
        }
    });

    return mutation;
}


export default useLogin