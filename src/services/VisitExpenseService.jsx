import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const VisitExpenseService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/visit-expenses`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating visit expenses.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/visit-expenses/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating visit expenses.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/visit-expenses/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting visit expenses.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/visit-expenses/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting visit expense details.", [error]);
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
      const url = `${BASE_URL}/visit-expenses${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting visit expenses", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

 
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
      const url = `${BASE_URL}/visit-expenses/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting visit expense filters", [error])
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
      const url = `${BASE_URL}/visit-expenses/customer/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting visit expenses", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
   approveOrReject: async (id, data) => {
      try{
        const response =  await api.patch(`${BASE_URL}/visit-expenses/${id}/approval`, data, axiosConfig);
        return response;
      }catch(error){
        console.log("Error in changing  visit expenses status.", error);
        throw new Error(error?.response?.data?.message || error.message);
      }
    },
}

export default VisitExpenseService