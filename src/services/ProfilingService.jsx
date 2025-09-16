import api from '../api';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};
const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const ProfilingService = {
  createProfiling: async (data) => {
    try {
      return await api.post(`${BASE_URL}/profiling`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating profiling.", [error]);
        throw error;
      }
    }
  },

  updateProfiling: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/profiling/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in updating profiling.", [error]);
        throw error;
      }
    }
  },

  deleteProfiling: async ({ id }) => {
    try {
      return await api.delete(`${BASE_URL}/profiling/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting profiling.", [error]);
      throw error;
    }
  },

  getProfiling: async (id) => {
    try {
      return await api.get(`${BASE_URL}/profiling/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting profiling data.", [error]);
      return error;
    }
  },

  getAllProfiling: async ({ page, limit, search, offset, filters, type, groupBy } = {}) => {
    try {
      let queryParams = [];

      if (page !== undefined) queryParams.push(`page=${page}`);
      if (limit !== undefined) queryParams.push(`limit=${limit}`);
      if (offset !== undefined) queryParams.push(`offset=${offset}`);
      if (type !== undefined) queryParams.push(`type=${type}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
      if (groupBy) queryParams.push(`groupBy=${encodeURIComponent(groupBy)}`);

      if (filters && typeof filters === 'object') {
        Object.entries(filters).forEach(([key, value]) => {
          queryParams.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`);
        });
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/profiling${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting profilings", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  profilingAssignToUser: async (id, assignees) => {
    try {
      return await api.post(`${BASE_URL}/profiling/assign/${id}`, assignees, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
      console.log("Error in assigning profiling.", [error]);
      throw error;
      }
    }
  },

  profilingFvAssignToUser: async (id, fv_assignees) => {
    try {
      return await api.post(`${BASE_URL}/profiling/fv_assign/${id}`, fv_assignees, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
      console.log("Error in field visit assigning profiling.", [error]);
      throw error;
      }
    }
  },

  changeProfilingStatus: async (id, data) => {
    try {
      return await api.post(`${BASE_URL}/profiling/change-status/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in changing profiling status.", error);
        throw error;
      }
    }
  },

  uploadFile: async (formData) => {
    try {
      return await api.post(`${BASE_URL}/profiling/import`, formData, {
        ...axiosConfig,
        headers: {
          ...axiosConfig.headers,
          'Content-Type': 'multipart/form-data',
        },
      });
    } catch (error) {
      console.log("Error in importing file.", [error]);
      throw new Error(error.message);
    }
  },

  getProfilingFilter: async ({ field, search, filters } = {}) => {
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
      const url = `${BASE_URL}/profiling/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting profiling filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getCompanies: async ({ field, search } = {}) => {
    try {
      let queryParams = [];

      if (field !== undefined) queryParams.push(`field=${field}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const url = `${BASE_URL}/profiling/list/company${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting companies list", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

};

export default ProfilingService;
