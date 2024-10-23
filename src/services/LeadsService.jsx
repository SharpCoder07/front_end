import axios from 'axios';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const leadsService = {
  createLeads: async (data) => {
    try {
      return await axios.post(`${BASE_URL}/lead`, data, axiosConfig);
    } catch (error) {

      console.log("Error in creating lead.", [error]);
      throw new Error(error.message);
    }
  },

  updateLeads: async (id, data) => {
    try {
      return await axios.put(`${BASE_URL}/lead/${id}`, data , axiosConfig);
    } catch (error) {

      console.log("Error in updating lead.", [error]);
      throw new Error(error.message);
    }
  },

  deleteLeads: async (id) => {
    try {
      return await axios.delete(`${BASE_URL}/lead/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in deleting leads.", [error]);
      throw new Error(error.message);
    }
  },

  getLeads: async (id) => {
    try {
      return await axios.get(`${BASE_URL}/lead/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in getting lead detail.", [error]);
      throw new Error(error.message);
    }
  },

  getAllLeads: async () => {
    try {
      return await axios.get(`${BASE_URL}/lead`, axiosConfig);
    } catch (error) {

      console.log("Error in getting leads.", [error]);
      throw new Error(error.message);
    }
  },

  uploadFile: async (formData) => {
    try {
      return await axios.post(`${BASE_URL}/lead/upload`, formData, {
        ...axiosConfig, 
        headers: {
          ...axiosConfig.headers, // Preserve existing headers
          'Content-Type': 'multipart/form-data', // Override Content-Type for file upload
        },
      });
    } catch (error) {
      console.log("Error in uploading file.", [error]);
      throw new Error(error.message);
    }
  }
};

export default leadsService;
