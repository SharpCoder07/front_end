import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const GroupService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/groups`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating group.", [error]);
        throw error;
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/groups/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in updating group.", [error]);
        throw error;
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/groups/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting group.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/groups/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting group detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async ({ page, limit, search, offset, filters }) => {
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
      const url = `${BASE_URL}/groups${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting groups", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  list: async () => {
    try {
      return await api.get(`${BASE_URL}/groups/list`, axiosConfig);
    } catch (error) {
      console.log("Error in getting groups list.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  checklist: async () => {
    try {
      return await api.get(`${BASE_URL}/groups?checklists=true`, axiosConfig);
    } catch (error) {
      console.log("Error in getting group checklists.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getGroupFilter: async ({ field, search, filters } = {}) => {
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
      const url = `${BASE_URL}/groups/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting group filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default GroupService