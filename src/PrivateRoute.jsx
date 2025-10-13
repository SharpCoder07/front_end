import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = () => {
    const { token, user } = useSelector((state) => state.auth);
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (user && !user.is_super_admin && location.pathname === "/dashboard") {
        return <Navigate to="/user-dashboard" replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;
