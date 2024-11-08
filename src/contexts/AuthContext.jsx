import { createContext, useContext, useEffect, useState, } from "react";
import { isTokenExpired, refreshToken } from "../utils/TokenUtils";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [auth, setAuth] = useState(!!localStorage.getItem('_token'));    

    useEffect(() => {
        checkToken();
        const interval = setInterval(checkToken, 5 * 60 * 1000)
        return () => clearInterval(interval);
    }, []);
    
    const checkToken = async() => { 
        const token = localStorage.getItem('_token');
        if(token) {
            if(isTokenExpired(token)){
                await refreshToken();
            }else{
                setAuth(true);
            }
        }else{
            setAuth(false)
        }
    }

    const login = async(token) => {
        localStorage.setItem('_token', token);
        setAuth(true)
    }
    const logout = () => {
        localStorage.removeItem('_token');
        setAuth(false)
    } 

    return (
        <AuthContext.Provider value={{ auth, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
export const useAuth = () => useContext(AuthContext);