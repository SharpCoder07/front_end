import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const CategoryService = {
    getAll: async () => {
        try {
            return await api.get(`${BASE_URL}/categories`, axiosConfig);
        } catch (error) {
            console.log("Error in getting categories.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/categories/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting category details.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/categories`, data, axiosConfig);
        } catch (error) {
            console.log("Error in creating category.", [error]);
            throw new Error(error?.response?.data?.message || error.message);
        }
    },
    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/categories/${id}`, data, axiosConfig);
        } catch (error) {
            console.log("Error in updating category.", [error]);
            throw new Error(error?.response?.data?.message || error.message);
        }
    },
    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/categories/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting category.", [error]);
            throw new Error(error?.response?.data?.message || error.message);
        }
    },
    listAll: async () => {
        try {
            return await api.get(`${BASE_URL}/categories/list`, axiosConfig);
        } catch (error) {
            console.log("Error in getting category list.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
};
export default CategoryService;