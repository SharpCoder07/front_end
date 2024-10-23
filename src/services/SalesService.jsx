import axios from 'axios';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const salesService = {
  createSales: async (data) => {
    try {
      return await axios.post(`${BASE_URL}/sales`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating sale.", [error]);
      throw new Error(error.message);
    }
  },

  updateSales: async (id, data) => {
    try {
      return await axios.put(`${BASE_URL}/sales/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating sale.", [error]);
      throw new Error(error.message);
    }
  },

  deleteSales: async (id) => {
    try {
      return await axios.delete(`${BASE_URL}/sales/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting sale.", [error]);
      throw new Error(error.message);
    }
  },

  getSales: async (id) => {
    try {
      return await axios.get(`${BASE_URL}/sales/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting sale detail.", [error]);
      throw new Error(error.message);
    }
  },

  getAllSales: async () => {
    try {
      return await axios.get(`${BASE_URL}/sales`, axiosConfig);
    } catch (error) {
      console.log("Error in getting sales.", [error]);
      throw new Error(error.message);
    }
  }
};

export default salesService;
