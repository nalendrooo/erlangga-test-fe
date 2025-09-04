import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { createAxiosJWT } from "../config/axios";

const customAxios = createAxiosJWT()

export const dashboardServices = {
    get: async () => customAxios.get(API_ENDPOINTS.dashboard),
    getCategory: async () => axios.get(API_ENDPOINTS.dashboard + '/category'),
    getProduct: async () => axios.get(API_ENDPOINTS.dashboard + '/product'),
    downloadProduct: async () => axios.get(API_ENDPOINTS.dashboard + '/download-product'),
    downloadReport: async () => axios.get(API_ENDPOINTS.dashboard + '/download-report'),
}