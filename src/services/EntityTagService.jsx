import api from '../api';
const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const EntityTagService = {
    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/entity-tags`, data, axiosConfig);
        } catch (error) {
            if (error.response?.status === 422) {
                throw error.response.data;
            } else {
                console.log("Error in creating entity-tags.", [error]);
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/entity-tags/${id}`, data, axiosConfig);
        } catch (error) {
            if (error.response?.status === 422) {
                throw error.response.data;
            } else {
                console.log("Error in updating entity-tags.", [error]);
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },
    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/entity-tags/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting entity-tags.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/entity-tags/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting entity-tags detail.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    getAll: async () => {
        try {
            return await api.get(`${BASE_URL}/entity-tags`, axiosConfig)
        } catch (error) {
            console.log("Error in getting entity-tags", [error])
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    list: async ({ search = "", type = "", entity_type = "" }) => {
        try {
            const queryParams = [];

            if (search !== undefined) queryParams.push(`search=${encodeURIComponent(search)}`);
            if (type !== undefined) queryParams.push(`type=${encodeURIComponent(type)}`);
            if (entity_type !== undefined) queryParams.push(`entity_type=${encodeURIComponent(entity_type)}`);

            const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
            const url = `${BASE_URL}/entity-tags/list${queryString}`;
            return await api.get(url, axiosConfig)
        } catch (error) {
            console.log("Error in getting entity-tags list", [error])
            throw new Error(error.response?.data?.message || error.message);
        }
    },
}

export default EntityTagService