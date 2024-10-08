import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api/v1'; 

const customersService = {
  createCustomers: async (data) => {
    return await axios.post(`${BASE_URL}/customers`, data);
  },
  
  updateCustomers: async (id, data) => {
    return await axios.put(`${BASE_URL}/customers/${id}`, data);
  },
  
  deleteCustomers: async (id) => {
    return await axios.delete(`${BASE_URL}/customers/${id}`);
  },
  
  getCustomers: async (id) => {
    return await axios.get(`${BASE_URL}/customers/${id}`);
  },

  getAllCustomers: async () => {
    return await axios.get(`${BASE_URL}/customers-table`); 
  },

  createBillingAddress: async (data) => {
    return await axios.post(`${BASE_URL}/billing-address`, data);
  },

  createShippingAddress: async (data) => {
    return await axios.post(`${BASE_URL}/shipping-address`, data);
  }

};

export default customersService;
