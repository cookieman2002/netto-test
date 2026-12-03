import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const HomePage = () => {
  const navigate = useNavigate();

  // Read the cookies we set in Login.jsx
  const token = Cookies.get("token");
  const role = Cookies.get("role");
  const username = Cookies.get("username") || "User"; // fallback just in case

  const handleLogout = () => {
    // Clear all cookies
    Cookies.remove("token");
    Cookies.remove("role");
    Cookies.remove("username");
    navigate("/login");
  };

  const tokenTest = () => {
    console.log("Token:", token);
    console.log("Role:", role);
    console.log("Username:", username);
    alert(`You are logged in as ${username} (${role})`);
  };

  return (
    <div className="p-10 min-h-screen bg-gray-50">
      <h1 className="text-3xl mb-2">Welcome, {username}!</h1>
      
      <p className="mb-6 text-gray-600">
        Your role is: <span className="font-bold text-black">{role}</span>
      </p>

      <div className="flex gap-4">
        <button
          onClick={handleLogout}
          className="border-2 border-black px-4 py-2 hover:bg-gray-200 transition-colors"
        >
          Log out
        </button>
        <button 
          onClick={tokenTest}
          className="border-2 border-blue-500 text-blue-500 px-4 py-2 hover:bg-blue-50 transition-colors"
        >
          Test Cookies
        </button>
      </div>

      {/* Role-based rendering example */}
      {role === "admin" && (
        <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          <strong>Admin Panel:</strong> Only admins can see this.
        </div>
      )}
    </div>
  );
};

export default HomePage;