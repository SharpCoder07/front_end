import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const DesignationService = {

  create: async (data) => {
    try {
      const designation = await api.post(`${BASE_URL}/designation`, data, axiosConfig);
      return designation;
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating designation.", [error]);
        throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/designation/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating designation.", [error]);
      throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/designation/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting designation.", [error]);
      throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/designation/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting designation detail.", [error]);
      throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/designation`, axiosConfig);
    } catch (error) {
      console.log("Error in getting designations.", [error]);
      throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
    }
  },

  listAll: async ({ departmentId, search = '' } = {}) => {
    try {
      let url = `${BASE_URL}/designation/list`;
      if (departmentId) url += `/${departmentId}`;
      if (search) url += `?search=${search}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting designations.", [error]);
      throw new Error(error?.response?.data?.message || error?.message || "An error occurred");
    }
  }
};

export default DesignationService;
