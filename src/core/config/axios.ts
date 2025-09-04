import useUserData from "@/features/_global/hooks/useUserData";
import axios from "axios";

export const createAxiosJWT = () => {
    const axiosJWT = axios.create();

    axiosJWT.interceptors.request.use(async (config) => {

        const modifiedConfig = { ...config };
        modifiedConfig.headers.Authorization = `Bearer ${localStorage.getItem('auth')}`;

        return config;
    });

    return axiosJWT;
};