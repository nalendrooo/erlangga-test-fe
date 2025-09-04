import { IDashboardResponse } from '@/core/model/dashboard';
import { dashboardServices } from '@/core/services/dashboard-service';
import { useQuery } from '@tanstack/react-query'; `1`
import { AxiosResponse } from 'axios';
import { useNavigate } from 'react-router-dom';

const useGetDashboard = () => {
    const navigate = useNavigate()
    const query = useQuery({
        queryKey: ['get dashboard'],
        queryFn: () => dashboardServices.get()
            .then((response: AxiosResponse<IDashboardResponse>) => response.data)
            .catch((err) => {
                if (err.response.status === 403 || err.response.status === 401) {
                    navigate('/login', { replace: true })
                }
            })
    })
    const { data, error, isLoading, refetch } = query

    return { data, error, isLoading, refetch }
}

export default useGetDashboard