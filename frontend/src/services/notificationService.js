import api from '../api/axios';

export const fetchNotificationsApi = () => api.get('/notifications');

export const markNotificationReadApi = (id) => api.put(`/notifications/${id}/read`);

export const markAllNotificationsReadApi = () => api.put('/notifications/read-all');
