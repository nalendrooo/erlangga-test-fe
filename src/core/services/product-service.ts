import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { createAxiosJWT } from "../config/axios";

const customAxios = createAxiosJWT()

export const productsServices = {
    get: async ({
        query
    }) => customAxios.get(API_ENDPOINTS.products, {
        params: {
            ...query
        }
    }),
    getDetail: async ({
        id
    }) => customAxios.get(API_ENDPOINTS.products + '/' + id),
    checkCode: async ({
        body
    }) => axios.post(API_ENDPOINTS.products + '/code', body),
    create: async ({
        body
    }) => axios.post(API_ENDPOINTS.products, body),
    delete: async ({
        id
    }) => axios.delete(API_ENDPOINTS.products + '/' + id),
    update: async ({
        body,
        path
    }) => axios.patch(API_ENDPOINTS.products + '/' + path, body),
    updateStock: async ({
        body,
        path
    }) => axios.patch(API_ENDPOINTS.products + '/' + path + '/stock', body),
    uploadProductImage: async ({
        body,
        path
    }) => axios.post(API_ENDPOINTS.products + '-image' + '/' + path + '/upload', body, {
        headers: {
            'Content-Type': 'multipart/form-data'

        }
    }),
    updateProductImage: async ({
        body,
        path
    }) => axios.post(API_ENDPOINTS.products + '-image' + '/' + path + '/upload' + '/update', body, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    }),

}