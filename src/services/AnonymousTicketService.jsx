import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const AnonymousTicketService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/anonymous-tickets`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating anonymous ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data, reference_ticket = null) => {
    try {
      const url = `${BASE_URL}/anonymous-tickets/${id}`;
      return await api.put(url, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating anonymous ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/anonymous-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting anonymous ticket detail.", [error]);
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
      const url = `${BASE_URL}/anonymous-tickets${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting anonymous tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeStatusOrPriority: async (id, data, columnType) => {
    try {
      return await api.post(`${BASE_URL}/anonymous-tickets/change/${columnType}/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing anonymous ticket status or priority.", [error]);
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
      const url = `${BASE_URL}/anonymous-tickets/customer/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting anonymous tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  assign: async (id, data) => {
    try {
      return await api.post(`${BASE_URL}/anonymous-tickets/assign/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in assigning anonymous ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAnonymousTicketsByStatus: async () => {
  try {
    const url = `${BASE_URL}/anonymous-tickets?groupBy=status`;
    return await api.get(url, axiosConfig);
  } catch (error) {
    console.log("Error in getting anonymous tickets by status", [error]);
    throw new Error(error.response?.data?.message || error.message);
  }
},

  getAnonymousTicketFilter: async ({ field, search, filters, id = "" } = {}) => {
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
      const url = `${BASE_URL}/anonymous-tickets/dynamic/list/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting anonymous tickets filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/anonymous-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  updateContact: async (id, data) => {
    try {
      const url = `${BASE_URL}/anonymous-tickets/${id}/contact-person`;

      return await api.put(url, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating anonymous ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default AnonymousTicketService