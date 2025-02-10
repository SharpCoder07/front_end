import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const SupportService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/supports`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating support.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/supports/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating support.", [error]);
      throw new Error(error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/supports/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting support.", [error]);
      throw new Error(error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/supports/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting support detail.", [error]);
      throw new Error(error.message);
    }
  },
  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/supports`, axiosConfig)
    } catch (error) {
      console.log("Error in getting supports", [error])
      throw new Error(error.message);
    }
  },

  changeStatusOrPriority: async (id, data, columnType) => {
    try {
      return await api.post(`${BASE_URL}/supports/change/${columnType}/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing support status or priority.", [error]);
      throw new Error(error.message);
    }
  },

  assign: async (id, data) => {
    try {
      return await api.post(`${BASE_URL}/supports/change-assignee/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in assigning support.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getByCustomer: async (id) => {
    try {
      return await api.get(`${BASE_URL}/supports/${id}/by-customer`, axiosConfig);
    } catch (error) {
      console.log("Error in getting support detail.", [error]);
      throw new Error(error.message);
    }
  }
}

export default SupportService