import { ICategoryResponse } from '@/core/model/category';
import { categoryServices } from '@/core/services/category-service';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';

const useGetCategory = () => {
    const [searchParams] = useSearchParams()

    const search = searchParams.get('search')

    const searchDebounce = useDebounce(search, 1000)
    const navigate = useNavigate()

    const query = useQuery({
        queryKey: ['get category', searchDebounce],
        refetchOnMount: false,
        queryFn: () => categoryServices.get({
            query: {
                search: searchDebounce
            }
        })
            .then((response: AxiosResponse<ICategoryResponse>) => response.data)
            .catch((err) => {
                if (err.response.status === 403 || err.response.status === 401) {
                    navigate('/login', { replace: true })
                }
            })
    })
    const { data, error, isLoading, refetch } = query

    return { data, error, isLoading, refetch }
}

export default useGetCategory