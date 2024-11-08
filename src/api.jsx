import axios from "axios";

import { isTokenExpired, refreshToken } from "./utils/TokenUtils";
const BASE_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
})

api.interceptors.request.use(
    async (config) => {
        const token = localStorage.getItem('_token');
        console.log(token);
        if(isTokenExpired(token)){
            const newToken = await refreshToken();
            config.headers['Authorization'] = `Bearer ${newToken}`;
        } else {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        config.headers['Authorization'] = `Bearer ${localStorage.getItem('_token')}`;
        return config;
    },
    (error) => Promise.reject(error)
);
export default api;