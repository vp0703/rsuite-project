import { createContext, useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../features/authSlice";

export const AuthContext = createContext();
export const useAuth =() => {
    return useContext(AuthContext);
}
export const AuthProvider = ({children}) => {
    const auth = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const handleLogin = (data) => dispatch(login(data));
    const handleLogout = () => dispatch(logout());

    return(
        <AuthContext.Provider
        value={{...auth, login: handleLogin, logout: handleLogout}}
        >
            {children}
        </AuthContext.Provider>
    );
};