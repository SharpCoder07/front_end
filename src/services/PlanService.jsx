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
      console.log("Error in creating group.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/plans/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating group.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/plans/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting group.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/plans/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting group detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async ({page, limit, search, offset, filters}) => {
    try {
      let filterParams = [];
      for (const key in filters) {
        if (filters.hasOwnProperty(key)) {
          filterParams += `&filters[${encodeURIComponent(key)}]=${encodeURIComponent(filters[key])}`;
        }
      }

      return await api.get(`${BASE_URL}/plans?page=${page}&limit=${limit}&search=${search}&offset=${offset}${filterParams}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting checklists", [error])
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
}

export default PlanService