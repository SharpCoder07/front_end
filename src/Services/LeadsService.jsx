import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api/v1'; 

const leadsService = {
  createLeads: async (data) => {
    return await axios.post(`${BASE_URL}/lead`, data);
  },
  
  updateLeads: async (id, data) => {
    return await axios.put(`${BASE_URL}/lead/${id}`, data);
  },
  
  deleteLeads: async (id) => {
    return await axios.delete(`${BASE_URL}/lead/${id}`);
  },
  
  getLeads: async (id) => {
    return await axios.get(`${BASE_URL}/lead/${id}`);
  },

  getAllLeads: async () => {
    return await axios.post(`${BASE_URL}/lead-table`); 
  },

  uploadFile: async (fileData) => {
    return await axios.post(`${BASE_URL}/profiling/upload`, fileData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }
};

export default leadsService;
