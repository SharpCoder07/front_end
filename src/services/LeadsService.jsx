import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const LeadsService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/lead`, data, axiosConfig);
    } catch (error) {
     if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating lead.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/lead/${id}`, data , axiosConfig);
    } catch (error) {
     if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updating lead.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  delete: async ({id}) => {
    try {
      return await api.delete(`${BASE_URL}/lead/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in deleting leads.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/lead/${id}`, axiosConfig);
    } catch (error) {

      console.log("Error in getting lead detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async ({page, limit, search, offset, filters, groupBy} = {}) => {
    try {
      let queryParams = [];
      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
      if (groupBy) queryParams.push(`groupBy=${encodeURIComponent(groupBy)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/lead${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting leads", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  listAll: async () => {
    try {
      return await api.get(`${BASE_URL}/lead/list`, axiosConfig);
    } catch (error) {

      console.log("Error in getting leads.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  leadAssignToUser: async (id, assignees) => {
    try{
      return await api.post(`${BASE_URL}/lead/assign/${id}`, assignees , axiosConfig); 
    }catch(error){
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
      console.log("Error in assigning lead.", [error]);
      throw error;
      }
    }
  },
  leadFvAssignToUser: async (id, assignees) => {
    try{
      return await api.post(`${BASE_URL}/lead/fv_assign/${id}`, assignees , axiosConfig); 
    }catch(error){
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
      console.log("Error in field visit assigning lead.", [error]);
      throw error;
      }
    }
  },
  changeLeadStatus: async (id, data) => {
    try{
      const response =  await api.post(`${BASE_URL}/lead/change/status/${id}`, data, axiosConfig);
      return response;
    }catch(error){
      if (error.response.status === 422) {
        throw error?.response?.data;
      }
      console.log("Error in changing lead status.", error);
      throw new Error(error?.response?.data?.message || error.message);
    }
  },

  uploadFile: async (formData) => {
    try {
      return await api.post(`${BASE_URL}/lead/upload`, formData, {
        ...axiosConfig, 
        headers: {
          ...axiosConfig.headers, 
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      console.log("Error in uploading file.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getLeadsFilter: async ({field, search, filters} = {}) => {
    try {
      let queryParams = [];

      if (field !== undefined) queryParams.push(`field=${field}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/lead/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting lead filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  export: async (data) => {
    try {
      return await api.post(`${BASE_URL}/lead/export`, data, {...axiosConfig, responseType: 'blob'});
    } catch (error) {
     if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating lead.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

    companyList: async (inputValue) => {
    try {
      return await api.get(`${BASE_URL}/lead/list/company`,  { params: { search: inputValue } }, axiosConfig);
    } catch (error) {

      console.log("Error in getting leads.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

};

export default LeadsService;
