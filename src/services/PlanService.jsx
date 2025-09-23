import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const PlanService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/plans`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating plan.", [error]);
        throw error;
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/plans/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in updating plan.", [error]);
        throw error;
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/plans/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting plan.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/plans/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting plan detail.", [error]);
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
      const url = `${BASE_URL}/plans${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.error("Error in getting plans", error);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  list: async () => {
    try {
      return await api.get(`${BASE_URL}/plans/list`, axiosConfig);
    } catch (error) {
      console.log("Error in getting groups list.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  // subscriptionPlan: async (id = null) => {
  //   try {
  //     return await api.get(`${BASE_URL}/plans?subscription=true/${id}`, axiosConfig);
  //   } catch (error) {
  //     console.log("Error in getting subscription plans.", [error]);
  //     throw new Error(error.message);
  //   }
  // },

  getPlansFilter: async ({field, search, filters} = {}) => {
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
      const url = `${BASE_URL}/plans/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting plans filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

}

export default PlanService