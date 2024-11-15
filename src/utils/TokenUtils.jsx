import { jwtDecode } from "jwt-decode";
import api from "../api";
const BASE_URL = process.env.REACT_APP_API_URL;

// Utility function to check if the token is expired
export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const { exp } = jwtDecode(token);
    return exp < Date.now() / 1000;
  } catch (e) {
    console.error('Failed to decode token:', e);
    return true;
  }
};

export const refreshToken = async() => {
    try{
        const response = await api.post(`${BASE_URL}/auth/refresh-token`, {}, {withCredentials: true});
        const newToken = response.data.data.token;
        localStorage.setItem('_token', newToken);

    }catch(error){
        console.error('Error in refreshing token', [error]);
        localStorage.removeItem("_token");
    }
}