import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const CheckListService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/checklists`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating checklist.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/checklists/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating checklist.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/checklists/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting checklist.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/checklists/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting checklist detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async ({page, limit, search, offset}) => {
    try {
      return await api.get(`${BASE_URL}/checklists?page=${page}&limit=${limit}&search=${search}&offset=${offset}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting checklists", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default CheckListService