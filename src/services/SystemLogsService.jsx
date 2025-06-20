import api from '../api';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};
const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const SystemLogsService = {

  getLog: async (id) => {
    try {
      return await api.get(`${BASE_URL}/system-logs/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting log detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAllLogs: async ({ page, limit, search, offset, filters } = {}) => {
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
      const url = `${BASE_URL}/system-logs${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting logs.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

   getLogsFilter: async ({ field, search, filters } = {}) => {
    try {
      let queryParams = [];

      if (field !== undefined) queryParams.push(`field=${field}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/system-logs/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting system logs filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getLogByType: async (type, id) => {
    try {
      return await api.get(`${BASE_URL}/system-logs/${type}/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting system-logs data.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
};

export default SystemLogsService;