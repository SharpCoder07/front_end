import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const EmployeeService = {

  create: async (data) => {
    try {
      const user = await api.post(`${BASE_URL}/employee`, data, axiosConfig);
      return user; 
    } catch (error) {
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in creating user.", [error]);
        throw new Error(error.response?.data?.message || error.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/employee/${id}`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updating user.", [error]);
        throw new Error(error.response?.data?.message || error.message);
      }
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/employee/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting user.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/employee/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting user detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/employee`, axiosConfig);
    } catch (error) {
      console.log("Error in getting users.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  list: async (id) => {
    try {
      return await api.get(`${BASE_URL}/employee/list/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting user detail.", [error]);
      throw new Error(error?.response?.data?.message || error.message);
    }
  },
};

export default EmployeeService;
