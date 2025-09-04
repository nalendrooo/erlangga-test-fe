import { usersServices } from '@/core/services/users-service';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

const useCheckEmail = ({
    email,
    enabled = false
}) => {

    const emailDebounce = useDebounce(email, 1000)

    const query = useQuery({
        queryKey: ['check email', emailDebounce],
        queryFn: () => usersServices.checkEmail({
            body: {
                email: emailDebounce
            }
        }).then((response: AxiosResponse) => response.data),
        enabled
    })
    const { data, error, isLoading, isFetched } = query
    return { data, error, isLoading, isFetched }
}

export default useCheckEmail