import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const SalesService = {
  createSales: async (data) => {
    try {
      return await api.post(`${BASE_URL}/sales`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating sale.", [error]);
      throw new Error(error.message);
    }
  },

  updateSales: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/sales/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating sale.", [error]);
      throw new Error(error.message);
    }
  },

  deleteSales: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/sales/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting sale.", [error]);
      throw new Error(error.message);
    }
  },

  getSales: async (id) => {
    try {
      return await api.get(`${BASE_URL}/sales/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting sale detail.", [error]);
      throw new Error(error.message);
    }
  },

  getAllSales: async () => {
    try {
      return await api.get(`${BASE_URL}/sales`, axiosConfig);
    } catch (error) {
      console.log("Error in getting sales.", [error]);
      throw new Error(error.message);
    }
  }
};

export default SalesService;
