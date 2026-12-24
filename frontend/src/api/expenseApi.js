import api from './axios';

export const getMyExpenses = () => api.get('/expenses');
export const createExpense = (data) => api.post('/expenses', data);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);