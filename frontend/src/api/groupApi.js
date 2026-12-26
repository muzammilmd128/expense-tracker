import api from './axios';

export const createGroup = (data) => api.post('/groups', data);
export const joinGroup = (data) => api.post('/groups/join', data);
export const getMyGroups = () => api.get('/groups');