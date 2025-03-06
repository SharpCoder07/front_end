import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const SubscriptionTicketService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/subscription-tickets`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/subscription-tickets/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/subscription-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/subscription-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting ticket detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/subscription-tickets`, axiosConfig)
    } catch (error) {
      console.log("Error in getting tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeStatusOrPriority: async (id, data, columnType) => {
    try {
      return await api.post(`${BASE_URL}/subscription-tickets/change/${columnType}/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing ticket status or priority.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  assign: async (id, data) => {
    try {
      return await api.post(`${BASE_URL}/subscription-tickets/change-assignee/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in assigning ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
}

export default SubscriptionTicketService