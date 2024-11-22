import { jwtDecode } from "jwt-decode";
import axios from "axios";
const BASE_URL = process.env.REACT_APP_API_URL;

// Utility function to check if the token is expired
export const isTokenExpired = (token) => {
  if (!token) return true;
  console.log("istoken expired check token", token)
  try {
    const { exp } = jwtDecode(token);
    return exp < (Date.now() / 1000) + 60;
  } catch (e) {
    console.error('Failed to decode token:', e);
    return true;
  }
};

export const refreshToken = async() => {
    try{
        const response = await axios.post(`${BASE_URL}/auth/refresh-token`, {}, {withCredentials: true});
        console.log("full response", response)
        const newToken = response?.data?.data?.token;
        console.log("new token", newToken);

        console.log("Before removing token:", localStorage.getItem('_token'));
        
        localStorage.removeItem('_token');

        console.log("After removing token:", localStorage.getItem('_token')); 
        if (!newToken) {
            throw new Error("Token not found in API response");
        }
        localStorage.setItem('_token', newToken);
        console.log("New token set:", localStorage.getItem('_token'));


    }catch(error){
        console.error('Error in refreshing token', [error]);
        localStorage.removeItem("_token");
    }
}