
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('TENANT');

  const [error, setError] = useState('');

  const navigate = useNavigate();

  function handleRegister(e) {

    e.preventDefault();
    setError('');

    if (name.trim() === '') {
      setError('Name is required');
      return;
    }

    if (password.length < 8) {
      setError('Password must contain at least 8 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Frontend demonstration only
    console.log({
      name,
      email,
      password,
      role
    });

    navigate('/login');
  }

  return (
    <div className="register-container">

      <h1>Create Account</h1>
      <p>Join RentNest today!</p>

      <form onSubmit={handleRegister}>

        <div>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>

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
            placeholder="Create password"
            required
          />
        </div>

        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            required
          />
        </div>

        <div>
          <label>Register As</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="TENANT">Tenant</option>
            <option value="OWNER">Property Owner</option>
          </select>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;
