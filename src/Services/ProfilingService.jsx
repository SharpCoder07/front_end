import axios from 'axios';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};
const BASE_URL = process.env.REACT_APP_API_URL;

const profilingService = {
  createProfiling: async (data) => {
    return await axios.post(`${BASE_URL}profiling`, data, axiosConfig);
  },
  
  updateProfiling: async (id, data) => {
    return await axios.put(`${BASE_URL}profiling/${id}`, data, axiosConfig);
  },
  
  deleteProfiling: async (id) => {
    return await axios.delete(`${BASE_URL}profiling/${id}`, axiosConfig);
  },
  
  getProfiling: async (id) => {
    return await axios.get(`${BASE_URL}profiling/${id}`, axiosConfig);
  },

  getAllProfiling: async () => {
    return await axios.post(`${BASE_URL}profiling-table`, axiosConfig); 
  }
};

export default profilingService;
