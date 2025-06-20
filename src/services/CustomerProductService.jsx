import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const CustomerProductService = {

getAll: async ({ page, limit, search, offset, filters, products } = {}) => {
    try {
      let queryParams = [];

      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (products !== undefined) queryParams.push(`products=${products}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`filters[${encodeURIComponent(key)}]=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/customer-orders${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting customers orders", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getCustomerProductsFilter: async ({field, search, filters} = {}) => {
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
      const url = `${BASE_URL}/customer-orders/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting customer orders filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      const url = `${BASE_URL}/customer-orders/${id}`;
      return await api.delete(url, axiosConfig);
    } catch (error) {
      console.log("Error in deleting customer orders", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeStage: async (id, data, columnType) => {
    try {
      const url = `${BASE_URL}/customer-orders/change/${columnType}/${id}`;
      return await api.post(url, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating customer orders stage", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  };

export default CustomerProductService;