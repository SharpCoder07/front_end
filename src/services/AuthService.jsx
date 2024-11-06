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
            return await axios.post(`${API_BASE_URL}/auth/login`, creds, axiosConfig);
        }catch(error){
            console.log("Error in login.", [error]);
            return new Error(error.response.data.message);
        }
    }
}
export default AuthService;