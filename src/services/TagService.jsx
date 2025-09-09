import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const TagService = {
    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/tags`, data, axiosConfig);
        } catch (error) {
            if (error.response?.status === 422) {
                throw error.response.data;
            } else {
                console.log("Error in creating tag.", [error]);
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/tags/${id}`, data, axiosConfig);
        } catch (error) {
            if (error.response?.status === 422) {
                throw error.response.data;
            } else {
                console.log("Error in updating tag.", [error]);
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },
    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/tags/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting tag.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/tags/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting tag detail.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    getAll: async () => {
        try {
            return await api.get(`${BASE_URL}/tags`, axiosConfig)
        } catch (error) {
            console.log("Error in getting tags", [error])
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    list: async ({ search = "" }) => {
        try {
            const queryParams = [];

            if (search !== undefined) queryParams.push(`search=${encodeURIComponent(search)}`);

            const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
            const url = `${BASE_URL}/tags/list${queryString}`;
            return await api.get(url, axiosConfig)
        } catch (error) {
            console.log("Error in getting tags", [error])
            throw new Error(error.response?.data?.message || error.message);
        }
    },
}

export default TagService