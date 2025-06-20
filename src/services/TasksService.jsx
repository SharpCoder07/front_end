import api from '../api';

const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};
const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const TasksService = {
  createTask: async (data) => {
    try{
      return await api.post(`${BASE_URL}/tasks`, data, axiosConfig);
    }catch(error){
      console.log("Error in creating task.", [error]);
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in creating task.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      }
    }
  },
  
  updateTask: async (id, data) => {
    try{
      return await api.put(`${BASE_URL}/tasks/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in updating task.", [error]);
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in updating task.", [error]);
        throw new Error(error?.response?.data?.message || error?.message);
      };
    }
  },
  
  deleteTask: async (id) => {
    try{
      return await api.delete(`${BASE_URL}/tasks/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in deleting task.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },
  
  getTask: async (id) => {
    try{
      return await api.get(`${BASE_URL}/tasks/${id}`, axiosConfig);
    }catch(error){
      console.log("Error in getting task detail.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  getAllTasks: async ({page, limit, search, offset, filters} = {}) => {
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
      const url = `${BASE_URL}/tasks${queryString}`;

      return await api.get(url, axiosConfig);
    } catch (error) {
      console.log("Error in getting tasks", [error])
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  taskAssignToUser: async (id, assignees) => {
    try{
      return await api.post(`${BASE_URL}/tasks/assign/${id}`, assignees , axiosConfig);
    }catch(error){
      console.log("Error in assigning tasks.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeTaskStatus: async (id, data) => {
    try{
      return await api.post(`${BASE_URL}/tasks/change-status/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in changing task status.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

  changeTaskPriority: async (id, data) => {
    try{
      return await api.post(`${BASE_URL}/tasks/change-priority/${id}`, data, axiosConfig);
    }catch(error){
      console.log("Error in changing task priority.", [error]);
      throw new Error(error.response?.data?.message || error.message);
    }
  },

   getTasksFilter: async ({field, search, filters} = {}) => {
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
        const url = `${BASE_URL}/tasks/dynamic/list${queryString}`;
  
        return await api.get(url, axiosConfig);
      } catch (error) {
        console.log("Error in getting tasks filters", [error])
        throw new Error(error.response?.data?.message || error.message);
      }
    },
};

export default TasksService;
