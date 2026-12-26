
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">

      <h2 className="logo">
        <Link to="/">RentNest</Link>
      </h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/properties">Properties</Link>

        {user ? (

          <>
            {user.role === 'TENANT' && (
              <Link to="/tenant-dashboard">
                Dashboard
              </Link>
            )}

            {user.role === 'OWNER' && (
              <Link to="/owner-dashboard">
                Dashboard
              </Link>
            )}

            <span>Hi, {user.email}</span>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>

        ) : (

          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>

        )}

      </div>

    </nav>
  );
}

export default Navbar;
