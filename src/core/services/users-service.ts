import axios from "axios";
import { API_ENDPOINTS } from "../config";
import { createAxiosJWT } from "../config/axios";

const customAxios = createAxiosJWT()

export const usersServices = {
    checkEmail: async ({
        body
    }) => axios.post(API_ENDPOINTS.users + '/check-email', body),
    register: async ({
        body
    }) => axios.post(API_ENDPOINTS.users, body),
    login: async ({
        body
    }) => axios.post(API_ENDPOINTS.users + '/login', body),
    logout: async () => customAxios.delete(API_ENDPOINTS.users + '/logout'),

}