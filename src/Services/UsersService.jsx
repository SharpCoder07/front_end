import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api/v1'; 

const usersService = {
  createUsers: async (data) => {
    return await axios.post(`${BASE_URL}/users`, data);
  },
  
  updateUsers: async (id, data) => {
    return await axios.put(`${BASE_URL}/users/${id}`, data);
  },
  
  deleteUsers: async (id) => {
    return await axios.delete(`${BASE_URL}/users/${id}`);
  },
  
  getUsers: async (id) => {
    return await axios.get(`${BASE_URL}/users/${id}`);
  },

  getAllUsers: async () => {
    return await axios.get(`${BASE_URL}/users-table`); 
  }
};

export default usersService;
