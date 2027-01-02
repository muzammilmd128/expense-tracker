import { useState, useEffect } from 'react';
import { createGroup, joinGroup, getMyGroups } from '../api/groupApi';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Groups() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Create form
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Join form
  const [inviteCode, setInviteCode] = useState('');

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      const res = await getMyGroups();
      setGroups(res.data);
    } catch (err) {
      setError('Failed to load groups');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await createGroup({ name, description });
      setSuccess(`Group created! Invite Code: ${res.data.inviteCode}`);
      setName('');
      setDescription('');
      loadGroups();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create group');
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await joinGroup({ inviteCode });
      setSuccess('Successfully joined the group!');
      setInviteCode('');
      loadGroups();
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid invite code or already joined');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading groups...</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '1.5rem' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <Link to="/dashboard" style={{ marginRight: '1rem', color: '#2563eb' }}>← Dashboard</Link>
          <h1 style={{ display: 'inline', margin: 0 }}>My Groups</h1>
        </div>
        <div>
          <span style={{ marginRight: '1rem' }}>Hi, {user?.fullName}</span>
          <button onClick={handleLogout} style={{ padding: '0.4rem 0.9rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </header>

      {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}
      {success && <p style={{ color: 'green', marginBottom: '1rem' }}>{success}</p>}

      {/* Create + Join Forms */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Create Group */}
        <form onSubmit={handleCreate} style={styles.card}>
          <h3>Create New Group</h3>
          <input
            placeholder="Group name (e.g. Goa Trip)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />
          <input
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.primaryBtn}>Create Group</button>
        </form>

        {/* Join Group */}
        <form onSubmit={handleJoin} style={styles.card}>
          <h3>Join a Group</h3>
          <input
            placeholder="Enter Invite Code"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.primaryBtn}>Join Group</button>
        </form>
      </div>

      {/* Groups List */}
      <h3>Your Groups</h3>
      {groups.length === 0 ? (
        <p>You have not joined any groups yet.</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {groups.map((group) => (
  <Link
    key={group.id}
    to={`/groups/${group.id}`}
    style={{ textDecoration: 'none', color: 'inherit' }}
  >
    <div style={styles.groupCard}>
      <div>
        <h4 style={{ margin: '0 0 0.3rem 0' }}>{group.name}</h4>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>
          {group.description || 'No description'}
        </p>
        <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.85rem' }}>
          Members: {group.memberCount} • Code: <strong>{group.inviteCode}</strong>
        </p>
      </div>
    </div>
  </Link>
))}
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  input: {
    width: '100%',
    padding: '0.6rem',
    marginBottom: '0.8rem',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '1rem',
  },
  primaryBtn: {
    width: '100%',
    padding: '0.7rem',
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  groupCard: {
    background: 'white',
    padding: '1.2rem 1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
    borderLeft: '4px solid #2563eb',
  },
};

export default Groups;