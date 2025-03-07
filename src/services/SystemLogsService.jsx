import api from '../api';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control':  'no-cache'
  },
};
const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const SystemLogsService = {

getLog: async (id) => {
    try{
        return await api.get(`${BASE_URL}/system-logs/${id}`, axiosConfig);
    }catch(error){
        console.log("Error in getting log detail.", [error]);
        throw new Error(error.response?.data?.message || error.message);
    }
    },

  getAllLogs: async (data) => {
    try{
      return await api.get(`${BASE_URL}/system-logs`, data, axiosConfig);
    }catch(error){
      console.log("Error in getting logs.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getLogByType: async (type, id) => {
    try {
      return await api.get(`${BASE_URL}/system-logs/${type}/${id}`, axiosConfig);  
    } catch (error) {
      console.log("Error in getting system-logs data.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
};

export default SystemLogsService;