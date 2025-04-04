import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const API_BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const CustomersService = {
  create: async (data) => {
    try {
      return await api.post(`${API_BASE_URL}/customers`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating customers.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${API_BASE_URL}/customers/${id}`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updatig customers.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  delete: async (id) => {
    try {
      return await api.delete(`${API_BASE_URL}/customers/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting customers.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer details.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async () => {
    try {
      return await api.get(`${API_BASE_URL}/customers`, axiosConfig);
    } catch (error) {
      console.log("Error in getting customers.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  listAll: async (query) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/list`, { params: { search: query } }, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer list", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  createProducts: async (data) => {
    try {
      return await api.post(`${API_BASE_URL}/customers/products`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in creating customers products.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },
  getProducts: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/products/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting customers products.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  updateProducts: async (id, data) => {
    try {
      return await api.put(`${API_BASE_URL}/customers/products/${id}`, data, axiosConfig);
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updating customers products.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },
  customerProductList: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/products-list/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting customers products list.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  validProductList: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/valid-products-list/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting valid products list.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}
export default CustomersService;
