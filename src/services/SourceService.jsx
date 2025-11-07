import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const SourceService = {

    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/sources`, data, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in creating source.", [error]);
                throw error;
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/sources/${id}`, data, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in updating source.", [error]);
                throw error;
            }
        }
    },

    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/sources/${id}`, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in deleting source.", [error]);
                throw error;
            }
        }
    },

    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/sources/${id}`, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in getting source.", [error]);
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
            const url = `${BASE_URL}/sources${queryString}`;

            return await api.get(url, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in getting source.", [error]);
                throw error;
            }
        }
    },

    listAll: async () => {
        try {
            return await api.get(`${BASE_URL}/sources/list`, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in getting source.", [error]);
                throw error;
            }
        }
    }
};

export default SourceService;
