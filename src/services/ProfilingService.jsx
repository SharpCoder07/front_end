import api from '../api';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};
const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const ProfilingService = {
  createProfiling: async (data) => {
    try{
      return await api.post(`${BASE_URL}/profiling`, data, axiosConfig);
    }catch(error){
      console.log("Error in creating profiling.", [error]);
      throw error;
    }
  },
  
  updateProfiling: async (id, data) => {
    try{
      return await api.put(`${BASE_URL}/profiling/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in updating profiling.", [error]);
      throw error;
    }
  },
  
  deleteProfiling: async (id) => {
    try{
      return await api.delete(`${BASE_URL}/profiling/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in deleting profiling.", [error]);
      throw error;
    }
  },
  

  getAllProfiling: async (type = "") => {
    try{
      return await api.get(`${BASE_URL}/profiling?type=${type}`, axiosConfig); 
    }catch(error){
      console.log("Error in getting profilings data.", [error]);
      throw error;
    }
  },

  getAllProfiling: async ({page, limit, search, offset, filters,type} = {}) => {
    try {
      let queryParams = [];

      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (offset !== undefined) queryParams.push(`type=${type}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/profiling${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting leads", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  profilingAssignToUser: async (id, assignees) => {
    try{
      return await api.post(`${BASE_URL}/profiling/assign/${id}`, assignees , axiosConfig); 
    }catch(error){
      console.log("Error in assigning profiling.", [error]);
      throw new Error(error.message);
    }
  },

  changeProfilingStatus: async (id, data) => {
    try{
      return await api.post(`${BASE_URL}/profiling/change-status/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in changing profiling status.", error);
      throw new Error(error?.response?.data?.message || "Internal server error");
    }
  },

  uploadFile: async (formData) => {
    try {
      return await api.post(`${BASE_URL}/profiling/upload`, formData, {
        ...axiosConfig, 
        headers: {
          ...axiosConfig.headers, 
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      console.log("Error in uploading file.", [error]);
      throw new Error(error.message);
    }
  }
};

export default ProfilingService;
