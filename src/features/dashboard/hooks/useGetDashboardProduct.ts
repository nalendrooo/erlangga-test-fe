import { IDashboardProductResponse } from '@/core/model/dashboard';
import { dashboardServices } from '@/core/services/dashboard-service';
import { useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';

const useGetDashboardProduct = () => {
    const query = useQuery({
        queryKey: ['get dashboard product'],
        queryFn: () => dashboardServices.getProduct()
            .then((response: AxiosResponse<IDashboardProductResponse>) => response.data)
    })
    const { data, error, isLoading, refetch } = query

    return { data, error, isLoading, refetch }
}

export default useGetDashboardProduct