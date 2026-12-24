import { useState, useEffect } from 'react';
import { getMyExpenses, createExpense, deleteExpense } from '../api/expenseApi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form state
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [expenseDate, setExpenseDate] = useState('');

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Load expenses when page opens
  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    try {
      const res = await getMyExpenses();
      setExpenses(res.data);
    } catch (err) {
      setError('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await createExpense({
        description,
        amount: parseFloat(amount),
        category,
        expenseDate: expenseDate || null,
      });
      // Clear form
      setDescription('');
      setAmount('');
      setCategory('');
      setExpenseDate('');
      // Refresh list
      loadExpenses();
    } catch (err) {
      setError('Could not add expense');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await deleteExpense(id);
      loadExpenses();
    } catch (err) {
      setError('Could not delete expense');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading expenses...</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '1.5rem' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>My Expenses</h1>
        <div>
          <span style={{ marginRight: '1rem' }}>Hi, {user?.fullName}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Add Expense Form */}
      <form onSubmit={handleAdd} style={styles.form}>
        <h3>Add New Expense</h3>
        <div style={styles.row}>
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
         <select value={category} onChange={(e) => setCategory(e.target.value)} required style={styles.input}>
  <option value="" disabled>
    Select Category
  </option>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Rent">Rent</option>
  <option value="Shopping">Shopping</option>
  <option value="Bills">Bills</option>
  <option value="Other">Other</option>
</select>
          <input
            type="date"
            value={expenseDate}
            onChange={(e) => setExpenseDate(e.target.value)}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>Add</button>
        </div>
      </form>

      {/* Expenses List */}
      <div style={{ marginTop: '2rem' }}>
        <h3>Recent Expenses</h3>
        {expenses.length === 0 ? (
          <p>No expenses yet. Add your first one!</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp.id}>
                  <td>{exp.expenseDate}</td>
                  <td>{exp.description}</td>
                  <td>{exp.category}</td>
                  <td>₹{exp.amount}</td>
                  <td>
                    <button onClick={() => handleDelete(exp.id)} style={styles.deleteBtn}>
                      Delete
                    </button>
                  </td>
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
  form: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  row: {
    display: 'flex',
    gap: '0.8rem',
    flexWrap: 'wrap',
    marginTop: '1rem',
  },
  input: {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '6px',
    flex: '1',
    minWidth: '120px',
  },
  button: {
    padding: '0.5rem 1.2rem',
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
  deleteBtn: {
    background: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '0.3rem 0.7rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default Expenses;