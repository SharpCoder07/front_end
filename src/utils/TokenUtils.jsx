import { jwtDecode } from "jwt-decode";
import axios from "axios";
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
        const response = await axios.post(`${BASE_URL}/auth/refresh-token`, {}, {withCredentials: true});
        const newToken = response.data.data.token;

        console.log("Before removing token:", localStorage.getItem('_token'));
        localStorage.removeItem('_token');
        console.log("After removing token:", localStorage.getItem('_token')); // Should print null
        console.log(newToken)
        localStorage.setItem('_token', newToken);
        console.log("New token set:", localStorage.getItem('_token')); // Should print null


    }catch(error){
        console.error('Error in refreshing token', [error]);
        localStorage.removeItem("_token");
    }
}