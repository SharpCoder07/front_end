import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const SubscriptionTicketService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/subscription-tickets`, data, axiosConfig);
    } catch (error) {
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in creating subscription ticket.", [error]);
        throw new Error(error.response?.data?.message || error.message);
      }
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/subscription-tickets/${id}`, data, axiosConfig);
    } catch (error) {
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in updating subscription ticket.", [error]);
        throw new Error(error.response?.data?.message || error.message);
      }
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/subscription-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/subscription-tickets/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting ticket detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
 
  getAll: async ({page, limit, search, offset, filters} = {}) => {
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
      const url = `${BASE_URL}/subscription-tickets${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting subscription tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeStatusOrPriority: async (id, data, columnType) => {
    try {
      return await api.post(`${BASE_URL}/subscription-tickets/change/${columnType}/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in changing ticket status or priority.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  assign: async (id, data) => {
    try {
      return await api.post(`${BASE_URL}/subscription-tickets/assign/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in assigning ticket.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

   getSubscriptionTicketsByStatus: async () => {
  try {
    const url = `${BASE_URL}/subscription-tickets?groupBy=status`;
    return await api.get(url, axiosConfig);
  } catch (error) {
    console.log("Error in getting subscription tickets by status", [error]);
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
      const url = `${BASE_URL}/subscription-tickets/customer/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting subscription tickets", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },


  getSubscriptionTicketFilter: async ({field, search, filters, id = ''} = {}) => {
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
      const url = `${BASE_URL}/subscription-tickets/dynamic/list/${id}${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting subscription tickets filters", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

    updateContact: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/subscription-tickets/${id}/contact-person`, data, axiosConfig);
    } catch (error) {
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in updating subscription ticket.", [error]);
        throw new Error(error.response?.data?.message || error.message);
      }
    }
  },

}

export default SubscriptionTicketService