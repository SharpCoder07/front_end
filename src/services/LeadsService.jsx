import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const LeadsService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/lead`, data, axiosConfig);
    } catch (error) {
     if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating lead.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/lead/${id}`, data , axiosConfig);
    } catch (error) {
     if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updating lead.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/lead/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in deleting leads.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/lead/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in getting lead detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/lead`, axiosConfig);
    } catch (error) {

      console.log("Error in getting leads.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  listAll: async () => {
    try {
      return await api.get(`${BASE_URL}/lead/list`, axiosConfig);
    } catch (error) {

      console.log("Error in getting leads.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  leadAssignToUser: async (id, assignees) => {
    try{
      return await api.post(`${BASE_URL}/lead/assign/${id}`, assignees , axiosConfig); 
    }catch(error){
      console.log("Error in assigning lead.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeLeadStatus: async (id, data) => {
    try{
      const response =  await api.post(`${BASE_URL}/lead/change/status/${id}`, data, axiosConfig);
      return response;
    }catch(error){
      console.log("Error in changing lead status.", error);
      throw new Error(error?.response?.data?.message || error.message);
    }
  },

  uploadFile: async (formData) => {
    try {
      return await api.post(`${BASE_URL}/lead/upload`, formData, {
        ...axiosConfig, 
        headers: {
          ...axiosConfig.headers, 
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      console.log("Error in uploading file.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
};

export default LeadsService;
