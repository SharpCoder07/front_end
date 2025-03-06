import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const ConfigurationService = {
  createConfiguration: async (data) => {
    try {
      return await api.post(`${BASE_URL}/configurations`, data, axiosConfig);
    } catch (error) {

      console.log("Error in creating configuration.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  updateConfiguration: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/configurations/${id}`, data, axiosConfig);
    } catch (error) {

      console.log("Error in updating configuration.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  deleteConfiguration: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/configurations/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in deleting configuration.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getConfiguration: async (id) => {
    try {
      return await api.get(`${BASE_URL}/configurations/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting configuration detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAllConfiguration: async (settingType = '') => {
    try {
      return await api.get(`${BASE_URL}/configurations?settingType=${settingType}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting configurations.", [error]);
      throw new Error(error?.response?.data?.message|| error?.message);
    }
  },

  getAllModules: async () => {
    try {
      return await api.get(`${BASE_URL}/modules`, axiosConfig);
    } catch (error) {

      console.log("Error in getting modules.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
}
export default ConfigurationService;
