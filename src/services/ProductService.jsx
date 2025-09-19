import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const ProductService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/products`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating product.", [error]);
        throw error;
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/products/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in updating product.", [error]);
        throw error;
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/products/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting product.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/products/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting product detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getSku: async (sku) => {
    try {
      return await api.get(`${BASE_URL}/products/sku/${sku}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting product sku.", [error]);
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
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/products${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting products", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  list: async ({ query = "", type = "" }) => {
    try {
      const queryParams = [];

      if (query !== undefined) queryParams.push(`search=${encodeURIComponent(query)}`);
      if (type !== undefined) queryParams.push(`type=${encodeURIComponent(type)}`);

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/products/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting products", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  vendorList: async () => {
    try {
      return await api.get(`${BASE_URL}/vendor/list/`, axiosConfig);
    } catch (error) {
      console.log("Error in getting vendor list", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  import: async (data) => {
    try {
      return await api.post(`${BASE_URL}/products/import`, data, {
        ...axiosConfig,
        headers: {
          ...axiosConfig?.headers,
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      console.error("Error in importing products", error);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getProductFilter: async ({ field, search, filters } = {}) => {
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
      const url = `${BASE_URL}/products/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting products filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeCategory: async (data) => {
    try {
      return await api.post(`${BASE_URL}/products/bulk/update`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing product category.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
};

export default ProductService