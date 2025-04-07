import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const ProductTicketService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/product-tickets`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating support.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data, reference_ticket=null) => {
    try {
      const url = reference_ticket
      ? `${BASE_URL}/product-tickets/${id}?reference_ticket=${true}`
      : `${BASE_URL}/product-tickets/${id}`;

    return await api.put(url, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating support.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/product-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting support.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/product-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting support detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/product-tickets`, axiosConfig)
    } catch (error) {
      console.log("Error in getting product-tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeStatusOrPriority: async (id, data, columnType) => {
    try {
      return await api.post(`${BASE_URL}/product-tickets/change/${columnType}/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing support status or priority.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  assign: async (id, data) => {
    try {
      return await api.post(`${BASE_URL}/product-tickets/assign/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in assigning support.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getByCustomer: async (id) => {
    try {
      return await api.get(`${BASE_URL}/product-tickets/${id}/by-customer`, axiosConfig);
    } catch (error) {
      console.log("Error in getting support detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  }
}

export default ProductTicketService