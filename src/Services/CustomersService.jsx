import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const customersService = {
  createCustomers: async (data) => {
    return await axios.post(`${API_BASE_URL}/company`, data);
  },
  
  updateCustomers: async (id, data) => {
    return await axios.put(`${API_BASE_URL}/company/${id}`, data);
  },
  
  deleteCustomers: async (id) => {
    return await axios.delete(`${API_BASE_URL}/company/${id}`);
  },
  
  getCustomers: async (id) => {
    return await axios.get(`${API_BASE_URL}/company/${id}`);
  },

  getAllCustomers: async () => {
    return await axios.post(`${API_BASE_URL}/company-table`); 
  },

  createBillingAddress: async (data) => {
    return await axios.post(`${API_BASE_URL}/billing-address`, data);
  },

  createShippingAddress: async (data) => {
    return await axios.post(`${API_BASE_URL}/shipping-address`, data);
  }

};

export default customersService;
