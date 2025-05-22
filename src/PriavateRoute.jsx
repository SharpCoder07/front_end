import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = () => {
    const {auth} = useSelector((state) => state.auth);
    const location = useLocation();
    return auth ? <Outlet /> : <Navigate to="/" state={{ from: location }} />;
}

export default PrivateRoute;