import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');
const PermissionsService = {
    getAll: async() => {
        try{
            return await api.get(`${BASE_URL}/permission`, axiosConfig);
        }catch(error){
            console.log("Error in get permission", error)
            throw new Error(error.response?.data?.message || error.message);
        } 
    },
    create: async(data) => {
        try{
            return await api.post(`${BASE_URL}/permission`, data, axiosConfig);
        }catch(error){
            if(error.response.status === 422){
                throw error.response.data;
            }else{
                console.log("Error in create permission", error)
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },
    getById: async(id) => {
        try{
            return await api.get(`${BASE_URL}/permission/${id}`, axiosConfig);
        }catch(error){
            console.log("Error in get permission by id", error)
            throw new Error(error.response?.data?.message || error.message);
        }
    },
    update: async(id, data) => {
        try{
            return await api.put(`${BASE_URL}/permission/${id}`, data, axiosConfig);
        }catch(error){
            if(error.response.status === 422){
                throw error.response.data;
            }else{
                console.log("Error in update permission", error)
                throw new Error(error.response?.data?.message || error.message);
            }
        }
    },
    delete: async (id) => {
        try {
            return await api.delete(`${BASE_URL}/permission/${id}`, axiosConfig);
        } catch (error) {
            console.log("Error in delete permission.", [error]);
            throw new Error(error.response?.data?.message || error.message);
        }
    },

}
export default PermissionsService;