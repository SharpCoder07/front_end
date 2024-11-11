import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const UsersService = {

  createUsers: async (data) => {
    try {
      return await api.post(`${BASE_URL}/users`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating user.", [error]);
      throw new Error(error.message);
    }
  },

  updateUsers: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/users/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating user.", [error]);
      throw new Error(error.message);
    }
  },

  deleteUsers: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/users/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting user.", [error]);
      throw new Error(error.message);
    }
  },

  getUsers: async (id) => {
    try {
      return await api.get(`${BASE_URL}/users/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting user detail.", [error]);
      throw new Error(error.message);
    }
  },

  getAllUsers: async () => {
    try {
      return await api.get(`${BASE_URL}/users`, axiosConfig);
    } catch (error) {
      console.log("Error in getting users.", [error]);
      throw new Error(error.message);
    }
  }
};

export default UsersService;
