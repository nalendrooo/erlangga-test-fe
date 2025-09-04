import { productsServices } from '@/core/services/product-service';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

const useCheckCodeProduct = ({
    kode,
    enabled = false,
    id
}) => {

    const kodeDebounce = useDebounce(kode, 1000)

    const query = useQuery({
        queryKey: ['check code product', kodeDebounce],
        queryFn: () => productsServices.checkCode({
            body: {
                kode: kodeDebounce,
                id
            }
        }).then((response: AxiosResponse) => response.data),
        enabled
    })
    const { data, error, isLoading, isFetched } = query
    return { data, error, isLoading, isFetched }
}


export default useCheckCodeProduct