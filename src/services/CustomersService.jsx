import axios from 'axios';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};

const API_BASE_URL = process.env.REACT_APP_API_URL;

const customersService = {
  createCustomers: async (data) => {

    try {
      return await axios.post(`${API_BASE_URL}/company`, data, axiosConfig);
    } catch (error) {
      console.log("Error in creating customers.", [error]);
      throw new Error(error.message);
    }
  },
  
  updateCustomers: async (id, data) => {
    try{
    return await axios.put(`${API_BASE_URL}/company/${id}`, data,axiosConfig);
    }catch (error) {
      console.log("Error in updating customers.", [error]);
      throw new Error(error.message);
    }
  },
  
  deleteCustomers: async (id) => {
    try{
    return await axios.delete(`${API_BASE_URL}/company/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in deleting customers.", [error]);
      throw new Error(error.message);
    }
  },
  
  getCustomers: async (id) => {
    try{
    return await axios.get(`${API_BASE_URL}/company/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in getting customer details.", [error]);
      throw new Error(error.message);
    }
  },

  getAllCustomers: async () => {
    try{
    return await axios.get(`${API_BASE_URL}/company`, axiosConfig); 
    }catch(error){
      console.log("Error in getting customers.", [error]);
      throw new Error(error.message);

    }
  },

  

};

export default customersService;
