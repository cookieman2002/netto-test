import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import axios from 'axios';
import logo from '../images/netto-logo_2.png';
import "../styles/App.css";

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:4000/api/login', {
        username,
        password
      });

      const { token, user } = response.data;

      // Save token + role + username in cookies
      Cookies.set('token', token, { expires: 1 });
      Cookies.set('role', user.role, { expires: 1 });
      Cookies.set('username', user.name, { expires: 1 }); // using user.name for a nicer welcome message

      navigate('/'); // go to homepage
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <img
        src={logo}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-md brightness-75"
      />
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>

      <div className="relative z-10 h-full flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white/20 backdrop-blur-xl border border-white/30 
                     rounded-2xl shadow-2xl p-8 flex flex-col gap-5"
        >
          <h1 className="text-3xl font-bold text-white text-center mb-2">
            Log in
          </h1>

          <input
            className="w-full px-4 py-3 rounded-lg bg-white/80 border border-white/50 
                       focus:outline-none focus:ring-2 focus:ring-white/70"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="w-full px-4 py-3 rounded-lg bg-white/80 border border-white/50 
                       focus:outline-none focus:ring-2 focus:ring-white/70"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-300 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-white text-gray-900 font-semibold 
                       hover:bg-gray-100 transition-colors disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;