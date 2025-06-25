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

  update: async (id, data, reference_ticket = null) => {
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
    updateContact: async (id, data) => {
    try {
      const url = `${BASE_URL}/product-tickets/${id}/contact-person`;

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

  getAll: async ({ page, limit, search, offset, filters } = {}) => {
    try {
      let queryParams = [];

      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/product-tickets${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting product tickets", [error])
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

  getProductTicketsByStatus: async () => {
  try {
    const url = `${BASE_URL}/product-tickets?groupBy=status`;
    return await api.get(url, axiosConfig);
  } catch (error) {
    console.log("Error in getting product tickets by status", [error]);
    throw new Error(error.response?.data?.message || error.message);
  }
},

  getByCustomerId: async ({ page, limit, search, offset, filters, id } = {}) => {

    try {
      let queryParams = [];

      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/product-tickets/${id}/by-customer${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting product tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getProductTicketFilter: async ({ field, search, filters, id = '' } = {}) => {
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
      const url = `${BASE_URL}/product-tickets/dynamic/list/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting product tickets filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default ProductTicketService