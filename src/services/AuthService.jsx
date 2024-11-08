import axios from "axios";

const axiosConfig = {
    headers: {
        'Content-Type': 'application/json'
    }
}
const API_BASE_URL = process.env.REACT_APP_API_URL;

const AuthService = {
    login: async(creds) => {
        try{
            const response = await axios.post(`${API_BASE_URL}/auth/login`, creds, axiosConfig);
            return response;
        }catch(error){
            console.log("Error in login.", [error.response]);
            const errorMessage = error.response?.data?.message || "An unknown error occurred during login";
            throw new Error(errorMessage);
        }
    }
}
export default AuthService;