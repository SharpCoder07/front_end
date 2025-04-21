import api from '../api';
const axiosConfig = {
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache'
  },
};

const BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const TwoFactorAuthService = {
  generate: async (data) => {
    try {
      return await api.get(`${BASE_URL}/auth/generate-2fa-secret`, axiosConfig);
    } catch (error) {
      if(error.response.status === 422){
        throw error.response.data;
      }else{
        console.log("Error in creating subscription ticket.", [error]);
        throw new Error(error.response?.data?.message || error.message);
      }
    }
  },

  enable2FA: async (data) => {
    try {
      return await api.post(`${BASE_URL}/auth/verify-2fa`, {data}, axiosConfig);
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

export default TwoFactorAuthService