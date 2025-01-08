import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL.replace(/\/$/, '');

const AuthService = {
    login: async(creds) => {
        try{
            const response = await axios.post(`${API_BASE_URL}/auth/login`, creds, { withCredentials: true });
            return response;
        }catch(error){
            console.log("Error in login.", [error.response]);
            const errorMessage = error.response?.data?.message || "An unknown error occurred during login";
            throw new Error(errorMessage);
        }
    }
}
export default AuthService;