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
      {/* Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
        }}
      >
        <h1 style={{ margin: 0, color: '#2563eb' }}>Expense Tracker</h1>
        <div>
          <span style={{ marginRight: '1rem' }}>Hi, {user?.fullName}</span>
          <button
            onClick={handleLogout}
            style={{
              padding: '0.5rem 1rem',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Welcome Card */}
      <div
        style={{
          background: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          marginBottom: '1.5rem',
        }}
      >
        <h2 style={{ marginTop: 0 }}>Welcome, {user?.fullName}!</h2>
        <p>Email: {user?.email}</p>
        <p style={{ color: '#64748b' }}>
          This is your personal dashboard. You can manage your expenses from here.
        </p>
      </div>

      {/* Quick Actions */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}
      >
        {/* Expenses Card / Button */}
        <Link
          to="/expenses"
          style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            textDecoration: 'none',
            color: 'inherit',
            border: '2px solid #2563eb',
            transition: 'transform 0.2s',
          }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0', color: '#2563eb' }}>My Expenses</h3>
          <p style={{ margin: 0, color: '#64748b' }}>
            Add, view and delete your personal expenses
          </p>
        </Link>

        {/* Placeholder for future Groups */}
        <div
          style={{
            background: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '12px',
            border: '2px dashed #cbd5e1',
            color: '#94a3b8',
          }}
        >
          <h3 style={{ margin: '0 0 0.5rem 0' }}>Groups (Coming Soon)</h3>
          <p style={{ margin: 0 }}>Shared expenses with friends will appear here</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;