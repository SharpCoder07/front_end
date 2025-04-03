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
      console.log("Error in creating group.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/groups/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating group.", [error]);
      throw new Error(error.response?.data?.message || error.message);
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
  getAll: async ({page, limit, search, offset, filters}) => {
    try {
      let filterParams = [];
      for (const key in filters) {
        if (filters.hasOwnProperty(key)) {
          filterParams += `&filters[${encodeURIComponent(key)}]=${encodeURIComponent(filters[key])}`;
        }
      }

      return await api.get(`${BASE_URL}/groups?page=${page}&limit=${limit}&search=${search}&offset=${offset}${filterParams}`, axiosConfig)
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
}

export default GroupService