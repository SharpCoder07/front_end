import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api/v1'; 

const profilingService = {
  createProfiling: async (data) => {
    return await axios.post(`${BASE_URL}/profiling`, data);
  },
  
  updateProfiling: async (id, data) => {
    return await axios.put(`${BASE_URL}/profiling/${id}`, data);
  },
  
  deleteProfiling: async (id) => {
    return await axios.delete(`${BASE_URL}/profiling/${id}`);
  },
  
  getProfiling: async (id) => {
    return await axios.get(`${BASE_URL}/profiling/${id}`);
  },

  getAllProfiling: async () => {
    return await axios.post(`${BASE_URL}/profiling-table`); 
  }
};

export default profilingService;
