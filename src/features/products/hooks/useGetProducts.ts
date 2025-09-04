import { IProdukResponse } from '@/core/model/product';
import { productsServices } from '@/core/services/product-service';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';

const useGetProducts = () => {
    const [searchParams] = useSearchParams()

    const search = searchParams.get('search')

    const searchDebounce = useDebounce(search, 1000)
    const navigate = useNavigate()

    const query = useQuery({
        queryKey: ['get products', searchDebounce],
        refetchOnMount: false,
        queryFn: () => productsServices.get({
            query: {
                search: searchDebounce
            }
        })
            .then((response: AxiosResponse<IProdukResponse>) => response.data)
            .catch((err) => {
                if (err.response.status === 403 || err.response.status === 401) {
                    navigate('/login', { replace: true })
                }
            })
    })
    const { data, error, isLoading, refetch } = query

    return { data, error, isLoading, refetch }
}

export default useGetProducts