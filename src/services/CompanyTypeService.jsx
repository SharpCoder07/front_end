import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const CompanyTypeService = {

    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/company-types`, data, axiosConfig);
        } catch (error) {
            if (error.response.status === 422) {
                throw error.response.data;
            } else {
                console.log("Error in creating company type.", [error]);
                throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/company-types/${id}`, data, axiosConfig);
        } catch (error) {
            console.log("Error in updating company type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/company-types/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting company type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/company-types/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting company type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    getAll: async () => {
        try {
            return await api.get(`${BASE_URL}/company-types`, axiosConfig);
        } catch (error) {
            console.log("Error in getting company type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

    listAll: async () => {
        try {
            return await api.get(`${BASE_URL}/company-types/list`, axiosConfig);
        } catch (error) {
            console.log("Error in getting company type.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    }
};

export default CompanyTypeService;
