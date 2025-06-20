import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const SubscriptionService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/subscriptions`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating subscription.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/subscriptions/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating subscription.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/subscriptions/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting subscription.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/subscriptions/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting subscription detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/subscriptions`, axiosConfig)
    } catch (error) {
      console.log("Error in getting subscriptions", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  checkUniqueSKU: async (sku) => {
    try {
      return await api.get(`${BASE_URL}/subscriptions/checksku/${sku}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting subscriptions", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  subscriptionByCustomer: async (customerId) => {
    try {
      return await api.get(`${BASE_URL}/subscriptions/customer/${customerId}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting subscriptions", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  }
}

export default SubscriptionService