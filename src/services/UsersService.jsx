import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const UsersService = {

  create: async (data) => {
    try {
      const user = await api.post(`${BASE_URL}/user`, data, axiosConfig);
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
      return await api.put(`${BASE_URL}/user/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating user.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/user/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting user.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/user/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting user detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/user`, axiosConfig);
    } catch (error) {
      console.log("Error in getting users.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
};

export default UsersService;
