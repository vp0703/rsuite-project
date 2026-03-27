import { Navigate } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext";

const RoleRoute = ({children, allowedRole}) => {
    const {role} = useAuth();
    return role === allowedRole ? children : <navigate to="/unauthorized"/>;
};
export default RoleRoute;
