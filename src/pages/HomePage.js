import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
const HomePage = () => {
    const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('auth');
    navigate('/login');
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl mb-6">Welcome! You are logged in</h1>
      <button
        onClick={handleLogout}
        className="border-2 border-black px-4 py-2"
      >
        Log out
      </button>
    </div>
  );
}
 
export default HomePage;