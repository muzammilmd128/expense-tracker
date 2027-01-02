import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getGroupById, getGroupMembers, getGroupBalances } from '../api/groupApi';
import { getGroupExpenses, createGroupExpense } from '../api/expenseApi';
import { useAuth } from '../context/AuthContext';

function GroupDetail() {
  const { id } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [split, setSplit] = useState({ balances: [], settlements: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');

  // Form state
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  useEffect(() => {
    if (id) {
      loadAll();
    }
  }, [id]);

  const loadAll = async () => {
    setError('');
    try {
      const [groupRes, membersRes, expensesRes, splitRes] = await Promise.all([
        getGroupById(id),
        getGroupMembers(id),
        getGroupExpenses(id),
        getGroupBalances(id),
      ]);

      setGroup(groupRes.data);
      setMembers(membersRes.data);
      setExpenses(expensesRes.data);
      setSplit(splitRes.data);
    } catch (err) {
      const message = err.response?.data?.message
        || err.message
        || 'Failed to load group';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    setFormError('');
    setSuccess('');
    try {
      await createGroupExpense(id, {
        description,
        amount: parseFloat(amount),
        category,
      });
      setSuccess('Expense added successfully!');
      setDescription('');
      setAmount('');
      setCategory('Food');
      loadAll();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Could not add expense');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading group details...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ color: 'red' }}>Error Loading Group</h2>
        <p>{error}</p>
        <p style={{ color: '#666', marginTop: '1rem' }}>
          Group ID from URL: <strong>{id}</strong>
        </p>
        <button onClick={loadAll} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
          Try Again
        </button>
        <br />
        <Link to="/groups" style={{ display: 'inline-block', marginTop: '1rem' }}>
          ← Back to Groups
        </Link>
      </div>
    );
  }

  if (!group) {
    return <div style={{ padding: '2rem' }}>Group not found</div>;
  }

  return (
    <div style={{ maxWidth: '950px', margin: '0 auto', padding: '1.5rem' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <Link to="/groups" style={{ color: '#2563eb', marginRight: '1rem' }}>← Back to Groups</Link>
          <h1 style={{ display: 'inline', margin: 0 }}>{group.name}</h1>
        </div>
        <button onClick={handleLogout} style={{ padding: '0.4rem 0.9rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Logout
        </button>
      </header>

      {success && <p style={{ color: 'green' }}>{success}</p>}
      {formError && <p style={{ color: 'red' }}>{formError}</p>}

      {/* Group Info */}
      <div style={styles.card}>
        <p><strong>Description:</strong> {group.description || 'No description'}</p>
        <p><strong>Invite Code:</strong> <span style={{ background: '#e0f2fe', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>{group.inviteCode}</span></p>
        <p><strong>Created by:</strong> {group.createdByName}</p>
        <p><strong>Members ({members.length}):</strong> {members.join(', ') || 'No members'}</p>
      </div>

      {/* Add Shared Expense Form */}
      <form onSubmit={handleAddExpense} style={{ ...styles.card, marginTop: '1.5rem' }}>
        <h3>Add Shared Expense</h3>
        <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            min="0.01"
            step="0.01"
            style={styles.input}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.input}>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Stay">Stay</option>
            <option value="Transport">Transport</option>
            <option value="Other">Other</option>
          </select>
          <button type="submit" style={styles.primaryBtn}>Add Expense</button>
        </div>
      </form>

      {/* Balances */}
      <div style={{ ...styles.card, marginTop: '1.5rem' }}>
        <h3>Balances</h3>
        <p style={{ color: '#666', fontSize: '0.85rem' }}>Every expense is split equally between all current members.</p>
        {split.balances.map((b) => (
          <p key={b.userId}>
            {b.name}:{' '}
            <strong style={{ color: b.balance < 0 ? '#dc2626' : '#16a34a' }}>
              {b.balance < 0 ? 'owes' : b.balance > 0 ? 'gets back' : 'settled'}
              {b.balance !== 0 && ` ₹${Math.abs(b.balance).toFixed(2)}`}
            </strong>
          </p>
        ))}
        {split.settlements.length > 0 && <h4>Settle up</h4>}
        {split.settlements.map((s, i) => (
          <p key={i}>{s.from} pays {s.to} <strong>₹{s.amount.toFixed(2)}</strong></p>
        ))}
      </div>

      {/* Shared Expenses List */}
      <div style={{ marginTop: '2rem' }}>
        <h3>Shared Expenses</h3>
        {expenses.length === 0 ? (
          <p>No shared expenses yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Paid by</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp.id}>
                  <td>{exp.expenseDate}</td>
                  <td>{exp.description}</td>
                  <td>{exp.category}</td>
                  <td>{exp.paidByName}</td>
                  <td>₹{exp.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'white',
    padding: '1.3rem 1.5rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  input: {
    padding: '0.55rem',
    border: '1px solid #ddd',
    borderRadius: '6px',
    flex: 1,
    minWidth: '120px',
  },
  primaryBtn: {
    padding: '0.55rem 1.2rem',
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
  },
};

export default GroupDetail;