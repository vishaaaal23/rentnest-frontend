
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('TENANT');

  const { login } = useAuth();

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      return;
    }

    // Demo login only - no backend verification
    login(email, role);

    if (role === 'TENANT') {
      navigate('/tenant-dashboard');
    } else {
      navigate('/owner-dashboard');
    }
  }

  return (
    <div className="login-container">

      <h1>Welcome Back!</h1>
      <p>Login to your RentNest account</p>

      <form onSubmit={handleLogin}>

        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <div>
          <label>Login As</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="TENANT">Tenant</option>
            <option value="OWNER">Property Owner</option>
          </select>
        </div>

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;
