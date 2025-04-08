import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const FeedbackLinkService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/feedback-links`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating feedback-link.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/feedback-links/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating feedback-link.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/feedback-links/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting feedback-link.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/feedback-links/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting feedback-link detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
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
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/feedback-links${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting feedback-links", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  checkUrl: async (data) => {
    try {
      return await api.post(`${BASE_URL}/feedback-links/check-url`, data, axiosConfig);
    } catch (error) {
      console.log("Error in getting feedback-link detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  activeUrl: async (data) => {
    try {
      return await api.post(`${BASE_URL}/feedback-links/active-url`, data, axiosConfig);
    } catch (error) {
      console.log("Error in getting feedback-link detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default FeedbackLinkService