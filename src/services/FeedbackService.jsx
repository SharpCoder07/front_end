import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const FeedbackService = {
  create: async (data) => {
    try {
      return await api.post(`${BASE_URL}/feedbacks`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  update: async (id, data) => {
    try {
      return await api.put(`${BASE_URL}/feedbacks/${id}`, data, axiosConfig);
    } catch (error) {
      console.log("Error in updating feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  delete: async (id) => {
    try {
      return await api.delete(`${BASE_URL}/feedbacks/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in deleting feedback.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  get: async (id) => {
    try {
      return await api.get(`${BASE_URL}/feedbacks/${id}`, axiosConfig);
    } catch (error) {
      console.log("Error in getting feedback detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  getAll: async (page=1) => {
    try {
      return await api.get(`${BASE_URL}/feedbacks?page=${page}`, axiosConfig)
    } catch (error) {
      console.log("Error in getting feedbacks", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },
}

export default FeedbackService