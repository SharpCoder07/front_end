import axios from 'axios';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};
const BASE_URL = process.env.REACT_APP_API_URL;

const profilingService = {
  createProfiling: async (data) => {
    try{
      return await axios.post(`${BASE_URL}profiling`, data, axiosConfig);
    }catch(error){
      console.log("Error in creating profiling.", [error]);
      throw new Error(error.message);
    }
  },
  
  updateProfiling: async (id, data) => {
    try{
      return await axios.put(`${BASE_URL}profiling/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in updating profiling.", [error]);
      throw new Error(error.message);
    }
  },
  
  deleteProfiling: async (id) => {
    try{
      return await axios.delete(`${BASE_URL}profiling/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in deleting profiling.", [error]);
      throw new Error(error.message);
    }
  },
  
  getProfiling: async (id) => {
    try{
      return await axios.get(`${BASE_URL}profiling/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in getting profiling detail.", [error]);
      throw new Error(error.message);
    }
  },

  getAllProfiling: async () => {
    try{
      return await axios.post(`${BASE_URL}profiling-table`, axiosConfig); 
    }catch(error){
      console.log("Error in getting profilings.", [error]);
      throw new Error(error.message);
    }
  }
};

export default profilingService;
