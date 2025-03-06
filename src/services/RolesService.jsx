import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const RolesService = {

  create: async (data) => {
    try {
      const role = await api.post(`${BASE_URL}/role`, data, axiosConfig);
      return role; 
    } catch (error) {
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in creating role.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/role/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating role.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/role/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting role.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/role/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting role detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  listAll: async (query) => {
    try {
      return await api.get(`${BASE_URL}/role/list`,{params:{search: query}}, axiosConfig);
    } catch (error) {
      console.log("Error in getting role list.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/role`, axiosConfig);
    } catch (error) {
      console.log("Error in fetch roles.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
};

export default RolesService;
