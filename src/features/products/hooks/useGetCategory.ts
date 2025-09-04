import { ICategoryResponse } from '@/core/model/category';
import { categoryServices } from '@/core/services/category-service';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useSearchParams } from 'react-router-dom';

const useGetCategory = () => {
    const [searchParams] = useSearchParams()

    const search = searchParams.get('search')

    const searchDebounce = useDebounce(search, 1000)

    const query = useQuery({
        queryKey: ['get category', searchDebounce],
        queryFn: () => categoryServices.get({
            query: {
                search: searchDebounce
            }
        }).then((response: AxiosResponse<ICategoryResponse>) => response.data)
        , refetchOnMount: false
    })
    const { data, error, isLoading } = query

    return { data, error, isLoading }
}

export default useGetCategory