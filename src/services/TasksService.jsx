import axios from 'axios';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
  },
};
const BASE_URL = process.env.REACT_APP_API_URL;

const TasksService = {
  createTask: async (data) => {
    try{
      return await axios.post(`${BASE_URL}/task`, data, axiosConfig);
    }catch(error){
      console.log("Error in creating task.", [error]);
      throw new Error(error.message);
    }
  },
  
  updateTask: async (id, data) => {
    try{
      return await axios.put(`${BASE_URL}/task/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in updating task.", [error]);
      throw new Error(error.message);
    }
  },
  
  deleteTask: async (id) => {
    try{
      return await axios.delete(`${BASE_URL}/task/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in deleting task.", [error]);
      throw new Error(error.message);
    }
  },
  
  getTask: async (id) => {
    try{
      return await axios.get(`${BASE_URL}/task/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in getting task detail.", [error]);
      throw new Error(error.message);
    }
  },

  getAllTasks: async () => {
    try{
      return await axios.get(`${BASE_URL}/task`, axiosConfig); 
    }catch(error){
      console.log("Error in getting tasks.", [error]);
      throw new Error(error.message);
    }
  }
};

export default TasksService;
