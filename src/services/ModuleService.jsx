import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');
const ModulesService = {
    getAll: async() => {
        try{
            return await api.get(`${BASE_URL}/modules/list`, axiosConfig);
        }catch(error){
            console.log("Error in get module", error)
            throw new Error(error.response?.data?.message || error.message);
        } 
    },
    create: async(data) => {
        try{
            return await api.post(`${BASE_URL}/modules`, data, axiosConfig);
        }catch(error){
            if(error.response.status === 422){
                throw error.response.data;
            }else{
                console.log("Error in create module", error)
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },
    getById: async(id) => {
        try{
            return await api.get(`${BASE_URL}/modules/${id}`, axiosConfig);
        }catch(error){
            console.log("Error in get module by id", error)
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    update: async(id, data) => {
        try{
            return await api.put(`${BASE_URL}/modules/${id}`, data, axiosConfig);
        }catch(error){
            if(error.response.status === 422){
                throw error.response.data;
            }else{
                console.log("Error in update module", error)
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },
    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/modules/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in delete module.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    list: async (query) => {
        try {
            return await api.get(`${BASE_URL}/modules/list`, {params:{search: query}}, axiosConfig);
        } catch (error) {
            console.log("Error in list module.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

}
export default ModulesService;