import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const API_BASE_URL = process.env.REACT_APP_API_URL;

const CompanyService = {
  create: async (data) => {
    try {
      return await api.post(`${API_BASE_URL}/company`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating company.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${API_BASE_URL}/company/${id}`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updatig company.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${API_BASE_URL}/company/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting company.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/company/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer details.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${API_BASE_URL}/company`, axiosConfig);
    } catch (error) {
      console.log("Error in getting company.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  listAll: async (query) => {
    try {
      return await api.get(`${API_BASE_URL}/company/list`, { params: { search: query } }, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer list", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}
export default CompanyService;
