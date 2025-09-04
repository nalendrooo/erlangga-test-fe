import { ICategoryResponse } from '@/core/model/category';
import { dashboardServices } from '@/core/services/dashboard-service';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

const useGetDashboardCategory = () => {
    const query = useQuery({
        queryKey: ['get dashboard category'],
        queryFn: () => dashboardServices.getCategory()
            .then((response: AxiosResponse<ICategoryResponse>) => response.data)
    })
    const { data, error, isLoading, refetch } = query

    return { data, error, isLoading, refetch }
}

export default useGetDashboardCategory