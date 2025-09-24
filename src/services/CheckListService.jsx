import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL;

const CheckListService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/checklists`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in creating checklist.", [error]);
        throw error;
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/checklists/${id}`, data, axiosConfig);
    } catch (error) {
      if (error?.response?.status === 422) {
        throw error?.response?.data;
      } else {
        console.log("Error in updating checklist.", [error]);
        throw error;
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/checklists/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting checklist.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/checklists/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting checklist detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async ({currentPage, limit, search, offset, filters}) => {
    try {
      let filterParams = [];
      for (const key in filters) {
        if (filters.hasOwnProperty(key)) {
          filterParams += `&filters[${encodeURIComponent(key)}]=${encodeURIComponent(filters[key])}`;
        }
      }

      return await api.get(`${BASE_URL}/checklists?page=${currentPage}&limit=${limit}&search=${search}&offset=${offset}${filterParams}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting checklists", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getCheckListFilter: async ({field, search, filters} = {}) => {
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
      const url = `${BASE_URL}/checklists/dynamic/list${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting checklist filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default CheckListService