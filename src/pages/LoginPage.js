import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import logo from '../images/netto-logo_2.png';
import "../styles/App.css";

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Both fields are required');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }

    if (username === 'admin' && password === 'hello') {
      Cookies.set('auth', 'true', { expires: 1 });
      navigate('/');
    } else {
      setError('Wrong username or password');
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background image with blur + dark overlay */}
      <img
        src={logo}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-md brightness-75"
      />

      {/* Extra glossy dark layer */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>

      {/* Centered login card */}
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
                       focus:outline-none focus:ring-2 focus:ring-white/70 placeholder-gray-600"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="w-full px-4 py-3 rounded-lg bg-white/80 border border-white/50 
                       focus:outline-none focus:ring-2 focus:ring-white/70 placeholder-gray-600"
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
            className="w-full py-3 rounded-lg bg-white text-gray-900 font-semibold 
                       hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Cookies from 'js-cookie';
// import logo from '../images/netto-logo_2.png';
// import "../styles/App.css"

// function Login() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Simple validation
//     if (!username.trim() || !password.trim()) {
//       setError('Both fields are required');
//       return;
//     }

//     if (password.length < 4) {
//       setError('Password must be at least 4 characters');
//       return;
//     }

//     // Fake login (replace later with real API)
//     if (username === 'admin' && password === 'hello') {
//       // Set cookie for 1 day
//       Cookies.set('auth', 'true', { expires: 1 });
//       navigate('/');           // go to home
//     } else {
//       setError('Wrong username or password');
//     }
//   };

//   return (
//     <div className="flex flex-row h-screen w-full">
//       <div className="w-[80%] h-full">
//         <img
//           className="w-full h-full object-cover"
//           src={logo}
//           alt="Netto logo"
//         />
//       </div>

//       <div className="w-[20%] h-full flex items-center justify-center input-style">
//         <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-4/5">
//           <input
//             className="border-2 border-black p-2"
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />
//           <input
//             className="border-2 border-black p-2"
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
          
//           {error && <p className="text-red-600 text-sm">{error}</p>}

//           <input
//             className="border-2 border-black p-2 cursor-pointer bg-white"
//             type="submit"
//             value="Log in"
//           />
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;