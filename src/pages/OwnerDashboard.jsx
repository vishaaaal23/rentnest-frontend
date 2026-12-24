
import { useAuth } from '../context/AuthContext';

function OwnerDashboard() {

  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Owner Dashboard</h1>

      <h2>Welcome, {user.email}</h2>

      <p>You are logged in as a Property Owner.</p>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default OwnerDashboard;
