import api from './axios';

export const createGroup = (data) => api.post('/groups', data);
export const joinGroup = (data) => api.post('/groups/join', data);
export const getMyGroups = () => api.get('/groups');
export const getGroupById = (id) => api.get(`/groups/${id}`);
export const getGroupMembers = (id) => api.get(`/groups/${id}/members`);
export const getGroupBalances = (id) => api.get(`/groups/${id}/balances`);