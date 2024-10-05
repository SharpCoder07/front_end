import axios from 'axios';

const BASE_URL = 'baseurl/api'; 

const leadsService = {
  createLeads: async (data) => {
    return await axios.post(`${BASE_URL}/leads`, data);
  },
  
  updateLeads: async (id, data) => {
    return await axios.put(`${BASE_URL}/leads/${id}`, data);
  },
  
  deleteLeads: async (id) => {
    return await axios.delete(`${BASE_URL}/leads/${id}`);
  },
  
  getLeads: async (id) => {
    return await axios.get(`${BASE_URL}/leads/${id}`);
  },

  getAllLeads: async () => {
    return await axios.get(`${BASE_URL}/leads-table`); 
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
