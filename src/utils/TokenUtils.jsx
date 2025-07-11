import { jwtDecode } from "jwt-decode";
import axios from "axios";
import AuthService from "../services/AuthService";
const BASE_URL = process.env.REACT_APP_API_URL;

// Utility function to check if the token is expired
export const isTokenExpired = (token) => {
  if (!token || typeof token !== "string" || token.split(".").length !== 3) {
    console.warn("Invalid token structure");
    return true;
  } 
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
        console.log('Token refreshed successfully:', response);
        const newToken = response?.data?.data?.token;
        if (!newToken) {
          throw new Error("Token not found in API response");
        }
        return newToken;
    }catch(error){
        console.error('Error in refreshing token', [error]);
        throw new Error(error?.response?.data?.message || "Failed to refresh token");
    }
}

export const getUserByToken = async(token) => {
  try{
    if (token) {
        const user = jwtDecode(token);
        if (!user || !user.id) throw new Error("Invalid token payload");
        return await AuthService.getUser(user.id);
    }else{
      return null;
    }
  }catch(error){
    console.error("Error in fetching user details", error)
    return null;
  }
}