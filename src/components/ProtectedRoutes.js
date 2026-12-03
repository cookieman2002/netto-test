import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode"; // Make sure this is installed! (npm i jwt-decode)

const ProtectedRoutes = ({ children }) => {
  const token = Cookies.get("token"); // Matches Login.jsx

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    // Check if expired
    if (decoded.exp < currentTime) {
      Cookies.remove("token");
      Cookies.remove("role");
      Cookies.remove("username");
      return <Navigate to="/login" replace />;
    }

    return children;
  } catch (error) {
    Cookies.remove("token");
    Cookies.remove("role");
    Cookies.remove("username");
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoutes;