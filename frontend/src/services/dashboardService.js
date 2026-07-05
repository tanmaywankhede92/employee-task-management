import api from '../api/axios';

export const fetchAdminDashboardApi = () => api.get('/dashboard/admin');

export const fetchEmployeeDashboardApi = () => api.get('/dashboard/employee');
