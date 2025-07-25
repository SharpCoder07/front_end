import api from '../api';

const axiosConfig = {
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache'
    },
};
const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const ProfileService = {
    create: async (data) => {
        try {
            return await api.post(`${BASE_URL}/profile`, data, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in creating profile.", [error]);
                throw error;
            }
        }
    },

    update: async (id, data) => {
        try {
            return await api.put(`${BASE_URL}/profile/${id}`, data, axiosConfig);
        } catch (error) {
            if (error?.response?.status === 422) {
                throw error?.response?.data;
            } else {
                console.log("Error in updating profile.", [error]);
                throw error;
            }
        }
    },

    delete: async ({ id }) => {
        try {
            return await api.delete(`${BASE_URL}/profile/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in deleting profile.", [error]);
            throw error;
        }
    },

    get: async (id) => {
        try {
            return await api.get(`${BASE_URL}/profile/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting profile data.", [error]);
            return error;
        }
    },

    getByUserId: async (userId) => {
        try {
            console.log("Fetching profile by user ID:", userId);
            return await api.get(`${BASE_URL}/profile/user/${userId}`, axiosConfig);
        } catch (error) {
            console.log("Error in getting profile data by user ID.", [error]);
            return error;
        }
    },

    getAll: async ({ page, limit, search, offset, filters, type, groupBy } = {}) => {
        try {
            let queryParams = [];

            if (page !== undefined) queryParams.push(`page=${page}`);
            if (limit !== undefined) queryParams.push(`limit=${limit}`);
            if (offset !== undefined) queryParams.push(`offset=${offset}`);
            if (type !== undefined) queryParams.push(`type=${type}`);
            if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
            if (groupBy) queryParams.push(`groupBy=${encodeURIComponent(groupBy)}`);

            if (filters && typeof filters === 'object') {
                Object.entries(filters).forEach(([key, value]) => {
                    queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
                });
            }

            const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
            const url = `${BASE_URL}/profile${queryString}`;

            return await api.get(url, axiosConfig);
        } catch (error) {
            console.log("Error in getting profiles", [error])
            throw new Error(error.response?.data?.message || error.message);
        }
    },

};

export default ProfileService;
