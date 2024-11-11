import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";

const PrivateRoute = () => {
    const {auth} = useAuth();
    const location = useLocation();
    return auth ? <Outlet /> : <Navigate to="/" state={{ from: location }} />;
}

export default PrivateRoute;