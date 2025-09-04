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

  delete: async ({ id }) => {
    try {
      return await api.delete(`${API_BASE_URL}/customers/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting customers.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  get: async (id) => {
    try {
      const response = await api.get(`${API_BASE_URL}/customers/${id}`, axiosConfig);
      return response;
    } catch (error) {
      console.log("Error in getting customer details.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getDetailsById: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/details/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer details.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAll: async ({ page, limit, search, offset, filters, products, groupBy, sortBy, sortOrder, order } = {}) => {
    try {
      let queryParams = [];

      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (sortBy !== undefined) queryParams.push(`sortBy=${sortBy}`);
      if (sortOrder !== undefined) queryParams.push(`sortOrder=${sortOrder}`);
      if (products !== undefined) queryParams.push(`products=${products}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
      if (groupBy) queryParams.push(`groupBy=${encodeURIComponent(groupBy)}`);
      if (order) queryParams.push(`order=${encodeURIComponent(order)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${API_BASE_URL}/customers${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting customers", [error])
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

  changeStatus: async (id, data) => {
    try {
      return await api.post(`${API_BASE_URL}/customers/change/status/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing profiling status.", error);
      throw new Error(error?.response?.data?.message || "Internal server error");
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
  latestPlan: async (id) => {
    try {
      return await api.get(`${API_BASE_URL}/customers/latest/plan/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting latest plan.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  uploadFile: async (data) => {
    try {
      return await api.post(`${API_BASE_URL}/customers/import`, data, {
        ...axiosConfig,
        headers: {
          ...axiosConfig.headers,
          'Content-Type': 'multipart/form-data',
        },

      });
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in importing customers.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },

  getCustomersFilter: async ({ field, search, filters } = {}) => {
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
      const url = `${API_BASE_URL}/customers/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting customers filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  sendEmail: async ({ id, type }) => {
    try {
      let queryParams = [];

      if (type !== undefined && type !== null && type !== '') {
        queryParams.push(`type=${encodeURIComponent(type)}`);
      }

      const queryString = queryParams.length ? `?${queryParams.join('&')}` : '';
      const url = `${API_BASE_URL}/customers/send-email/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in sending email.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getCustomerLeads: async ({ page, limit, search, offset, filters, company }) => {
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
      const url = `${API_BASE_URL}/customers/${company}/leads${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting field visit filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  }

}
export default CustomersService;
