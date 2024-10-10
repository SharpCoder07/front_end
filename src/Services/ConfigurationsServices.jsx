import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api/v1'; 

const configurationService = {
  createConfiguration: async (data) => {
    return await axios.post(`${BASE_URL}/configurations`, data);
  },
  
  updateConfiguration: async (id, data) => {
    return await axios.put(`${BASE_URL}/configurations/${id}`, data);
  },
  
  deleteConfiguration: async (id) => {
    return await axios.delete(`${BASE_URL}/configurations/${id}`);
  },
  
  getConfiguration: async (id) => {
    return await axios.get(`${BASE_URL}/configurations/${id}`);
  },
  

  getAllConfiguration: async () => {
    return await axios.post(`${BASE_URL}/configurations-table`); 
  },

  getAllModules: async () => {
    return await axios.get(`${BASE_URL}/modules`); 
  }
};

export default configurationService;
