import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api/v1'; 

const configurationService = {
  createConfiguration: async (data) => {
    return await axios.post(`${BASE_URL}/configuration`, data);
  },
  
  updateConfiguration: async (id, data) => {
    return await axios.put(`${BASE_URL}/configuration/${id}`, data);
  },
  
  deleteConfiguration: async (id) => {
    return await axios.delete(`${BASE_URL}/configuration/${id}`);
  },
  
  getConfiguration: async (id) => {
    return await axios.get(`${BASE_URL}/configuration/${id}`);
  },

  getAllConfiguration: async () => {
    return await axios.get(`${BASE_URL}/configuration-table`); 
  }
};

export default configurationService;
