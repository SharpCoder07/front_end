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
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in creating company type.", [error]);
                throw error;
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/company-types/${id}`, data, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in update company type.", [error]);
                throw error;
            }
        }
    },

    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/company-types/${id}`, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in deleting company type.", [error]);
                throw error;
            }
        }
    },

    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/company-types/${id}`, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in getting company type.", [error]);
                throw error;
            }
        }
    },

    getAll: async ({ page, limit, search, offset, filters } = {}) => {
        try {
            let queryParams = [];
            if (page !== undefined) queryParams.push(`page=${page}`);
            if (limit !== undefined) queryParams.push(`limit=${limit}`);
            if (offset !== undefined) queryParams.push(`offset=${offset}`);
            if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

            if (filters && typeof filters === 'object') {
                Object.entries(filters).forEach(([key, value]) => {
                    queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
                });
            }

            const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
            const url = `${BASE_URL}/company-types${queryString}`;

            return await api.get(url, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in getting company type.", [error]);
                throw error;
            }
        }
    },

    listAll: async () => {
        try {
            return await api.get(`${BASE_URL}/company-types/list`, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in getting company type.", [error]);
                throw error;
            }
        }
    }
};

export default CompanyTypeService;
