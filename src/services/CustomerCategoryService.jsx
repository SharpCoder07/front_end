import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'

  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const CustomerCategoryService = {

  getAll: async ({ page, limit, search, offset, filters } = {}) => {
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
      const url = `${BASE_URL}/customer-categories${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer-categories", [error])
      throw error;
    }
  },

  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/customer-categories/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting category details.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/customer-categories`, data, {
        ...axiosConfig,
        headers: {
          ...axiosConfig.headers,
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating customer category.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },
  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/customer-categories/${id}`, data, {
        ...axiosConfig,
        headers: {
          ...axiosConfig.headers,
          'Content-Type': 'multipart/form-data',
        }});
    } catch (error) {
      if (error.response.status === 422) {
        throw error.response.data;
      } else {
        console.log("Error in updating customer category.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/customer-categories/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting category.", [error]);
      throw new Error(error?.response?.data?.message || error.message);
    }
  },
  list: async ({ search = '', type = '' }) => {
    try {
      const queryParams = [];

      if (search!== undefined) queryParams.push(`search=${encodeURIComponent(search)}`);
      if (type!== undefined) queryParams.push(`type=${encodeURIComponent(type)}`);

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/customer-categories/list${queryString}`;
      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting category list.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getCustomerCategoryFilter: async ({ field, search, filters } = {}) => {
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
      const url = `${BASE_URL}/customer-categories/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer-categories filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
};
export default CustomerCategoryService;