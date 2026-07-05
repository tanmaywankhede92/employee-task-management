import api from '../api/axios';

export const registerUser = (userData) => api.post('/auth/register', userData);

export const loginUser = (credentials) => api.post('/auth/login', credentials);

export const logoutUser = () => api.post('/auth/logout');

export const logoutAllUser = () => api.post('/auth/logout-all');

export const refreshUserToken = () => api.post('/auth/refresh');

export const getCurrentUser = () => api.get('/auth/me');
