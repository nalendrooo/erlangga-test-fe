import { categoryServices } from '@/core/services/category-service';
import { snackbarAtom } from '@/core/state/store';
import { useMutation } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSetAtom } from 'jotai';
import { productsServices } from '@/core/services/product-service';
import { useNavigate } from 'react-router-dom';
import { usersServices } from '@/core/services/users-service';

const useLogout = () => {

    const setOpenSnackbar = useSetAtom(snackbarAtom)

    const navigate = useNavigate()

    const mutation = useMutation({
        mutationKey: ["logout"],
        mutationFn: () => {
            return usersServices.logout()
                .then((response: AxiosResponse) => response.data);
        },
        onSuccess: (res) => {
            navigate("/login", { replace: true })
            setOpenSnackbar({ open: true, message: 'Logout success', severity: "success" })
            localStorage.removeItem('auth');
        },
        onError: (res: any) => {
            setOpenSnackbar({ open: true, message: res?.response.data.error.message, severity: "error" })
        }
    });

    return mutation;
}


export default useLogout