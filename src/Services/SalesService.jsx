import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL;

const salesService = {
  createSales: async (data) => {
    return await axios.post(`${BASE_URL}/sales`, data);
  },
  
  updateSales: async (id, data) => {
    return await axios.put(`${BASE_URL}/sales/${id}`, data);
  },
  
  deleteSales: async (id) => {
    return await axios.delete(`${BASE_URL}/sales/${id}`);
  },
  
  getSales: async (id) => {
    return await axios.get(`${BASE_URL}/sales/${id}`);
  },

  getAllSales: async () => {
    return await axios.get(`${BASE_URL}/sales-table`); 
  }
};

export default salesService;
