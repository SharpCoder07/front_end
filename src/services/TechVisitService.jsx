import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const TechVisitService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/tech-visits`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/tech-visits/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/tech-visits/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/tech-visits/${id}`, axiosConfig);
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
      const url = `${BASE_URL}/tech-visits${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting tech-visits", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
//    assign: async (id, assignees) => {
//     try{
//       return await api.post(`${BASE_URL}/tech-visits/assign/${id}`, assignees , axiosConfig);
//     }catch(error){
//       console.log("Error in assigning tech-visits.", [error]);
//       throw new Error(error.response?.data?.message || error.message);
//     }
//   },

//   changeStatus: async (id, data) => {
//     try{
//       const response =  await api.post(`${BASE_URL}/tech-visits/change/status/${id}`, data, axiosConfig);
//       return response;
//     }catch(error){
//       console.log("Error in changing tech-visits status.", error);
//       throw new Error(error?.response?.data?.message || error.message);
//     }
//   },

   getFieldVisitFilter: async ({field, search, filters} = {}) => {
    try {
      let queryParams = [];

      if (field !== undefined) queryParams.push(`field=${field}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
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

export default TechVisitService