import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { createAxiosJWT } from "../config/axios";

const customAxios = createAxiosJWT()

export const categoryServices = {
    get: async ({
        query
    }) => customAxios.get(API_ENDPOINTS.category, {
        params: {
            ...query
        }
    }),
    create: async ({
        body
    }) => axios.post(API_ENDPOINTS.category, body),
    update: async ({
        body,
        path
    }) => axios.patch(API_ENDPOINTS.category + '/' + path, body),
    delete: async ({
        id
    }) => axios.delete(API_ENDPOINTS.category + '/' + id),
}