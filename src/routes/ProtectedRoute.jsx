import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
 const ProtectedRoute = ({children}) =>{
    const {user} = useAuth();
     
    return user ? children : <Navigate to="/login" state={{ message :"Please login first"}}/>;
 };
 export default ProtectedRoute;
