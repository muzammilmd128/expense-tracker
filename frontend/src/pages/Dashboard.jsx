import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, color: '#2563eb' }}>Expense Tracker</h1>
        <div>
          <span style={{ marginRight: '2rem' }}>Hi, {user?.fullName}</span>
          <button
            onClick={handleLogout}
            style={{ padding: '0.5rem 1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Logout
          </button>
        </div>
      </header>

      <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '1.5rem' }}>
        <h2 style={{ marginTop: 0 , color: 'blue'}}>Welcome, {user?.fullName}!</h2>
        <p>Email: {user?.email}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <Link to="/expenses" style={cardStyle}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: '#2563eb' }}>My Expenses</h3>
          <p style={{ margin: 0, color: '#64748b' }}>Add, view and delete personal expenses</p>
        </Link>

        <Link to="/groups" style={cardStyle}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: '#2563eb' }}>Groups</h3>
          <p style={{ margin: 0, color: '#64748b' }}>Create or join groups and split expenses</p>
        </Link>
      </div>
    </div>
  );
}

const cardStyle = {
  background: 'white',
  padding: '1.5rem',
  borderRadius: '12px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  textDecoration: 'none',
  color: 'inherit',
  border: '2px solid #2563eb',
};

export default Dashboard;