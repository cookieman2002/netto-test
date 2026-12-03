import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";


const ProtectedRoutes = ({ children }) => {
    const isLoggedIn = Cookies.get("auth") === "true";
    if(!isLoggedIn){
        return <Navigate to="/login" replace/>
    }
    return children
}
 
export default ProtectedRoutes;