import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const IndustryTypeService = {

    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/industry-types`, data, axiosConfig);
        } catch (error) {
            if (error.response.status === 422) {
                throw error.response.data;
            } else {
                console.log("Error in creating industry type.", [error]);
                throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/industry-types/${id}`, data, axiosConfig);
        } catch (error) {
            console.log("Error in updating industry type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/industry-types/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting industry type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/industry-types/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting industry type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    getAll: async () => {
        try {
            return await api.get(`${BASE_URL}/industry-types`, axiosConfig);
        } catch (error) {
            console.log("Error in getting industry type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    listAll: async () => {
        try {
            return await api.get(`${BASE_URL}/industry-types/list`, axiosConfig);
        } catch (error) {
            console.log("Error in getting industry type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    }
};

export default IndustryTypeService;
