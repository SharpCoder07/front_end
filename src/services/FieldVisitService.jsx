import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const FieldVisitService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/field-visits`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating feedback.", [error]);
        throw error;
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/field-visits/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in updating feedback.", [error]);
        throw error;
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/field-visits/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/field-visits/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting feedback detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  
  getAll: async ({ page, limit, search, offset, filters, groupBy } = {}) => {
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
      const url = `${BASE_URL}/field-visits${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting field-visits", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
   assign: async (id, assignees) => {
    try{
      return await api.post(`${BASE_URL}/field-visits/assign/${id}`, assignees , axiosConfig);
    }catch(error){
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in assigning field-visits.", [error]);
        throw error;
      }
    }
  },

   addCoworkers: async (id, coworker) => {
    try{
      return await api.post(`${BASE_URL}/field-visits/add/coworker/${id}`, coworker , axiosConfig);
    }catch(error){
      console.log("Error in adding coworker to field-visits.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeStatus: async (id, data) => {
    try{
      const response =  await api.post(`${BASE_URL}/field-visits/change/status/${id}`, data, axiosConfig);
      return response;
    }catch(error){
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in changing field-visits status.", error);
        throw error;
      }
    }
  },

   getFieldVisitFilter: async ({field, search, filters} = {}) => {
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
      const url = `${BASE_URL}/field-visits/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting field visit filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getByCustomer: async ({page, limit, search, offset, filters, id}) => {
    try {
      let queryParams = [];
      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/field-visits/customer/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting field visit filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default FieldVisitService