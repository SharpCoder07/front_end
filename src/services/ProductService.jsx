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
      console.log("Error in creating product.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/products/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating product.", [error]);
      throw new Error(error.response?.data?.message || error.message);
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
  getAll: async () => {
    try {
      return await api.get(`${BASE_URL}/products`, axiosConfig)
    } catch (error) {
      console.log("Error in getting products", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  checkUniqueSKU: async (sku) => {
    try {
      return await api.get(`${BASE_URL}/products/checksku/${sku}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting products", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  list: async () => {
    try {
      return await api.get(`${BASE_URL}/products/list`, axiosConfig)
    } catch (error) {
      console.log("Error in getting products", [error])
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
};

export default ProductService