import axios from 'axios';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const ConfigurationService = {
  createConfiguration: async (data) => {
    try {
      return await axios.post(`${BASE_URL}/configurations`, data, axiosConfig);
    } catch (error) {

      console.log("Error in creating configuration.", [error]);
      throw new Error(error.message);
    }
  },

  updateConfiguration: async (id, data) => {
    try {
      return await axios.put(`${BASE_URL}/configurations/${id}`, data, axiosConfig);
    } catch (error) {

      console.log("Error in updating configuration.", [error]);
      throw new Error(error.message);
    }
  },

  deleteConfiguration: async (id) => {
    try {
      return await axios.delete(`${BASE_URL}/configurations/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in deleting configuration.", [error]);
      throw new Error(error.message);
    }
  },

  getConfiguration: async (id) => {
    try {
      return await axios.get(`${BASE_URL}/configurations/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting configuration detail.", [error]);
      throw new Error(error.message);
    }
  },


  getAllConfiguration: async () => {
    try {
      return await axios.get(`${BASE_URL}/configurations`, axiosConfig);
    } catch (error) {
      console.log("Error in getting configurations.", [error]);
      throw new Error(error.message);
    }
  },

  getAllModules: async () => {
    try {
      return await axios.get(`${BASE_URL}/modules`, axiosConfig);
    } catch (error) {

      console.log("Error in getting modules.", [error]);
      throw new Error(error.message);
    }
  }
};

export default ConfigurationService;
