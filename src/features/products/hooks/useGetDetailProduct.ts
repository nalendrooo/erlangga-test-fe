import { IProdukResponse, IProdukResponse2 } from '@/core/model/product';
import { productsServices } from '@/core/services/product-service';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

const useGetDetailProducts = () => {

    const params = useParams()
    const navigate = useNavigate()

    const query = useQuery({
        queryKey: ['get detail products'],
        queryFn: () => productsServices.getDetail({
            id: params.id
        })
            .then((response: AxiosResponse<IProdukResponse2>) => response.data)
            .catch((err) => {
                if (err.response.status === 403 || err.response.status === 401) {
                    navigate('/login', { replace: true })
                }
            }),
        enabled: !!params.id
    })
    const { data, error, isLoading, refetch } = query

    return { data, error, isLoading, refetch }
}

export default useGetDetailProducts