import api from '../api/axios';

export const fetchTasksApi = (params) => api.get('/tasks', { params });

export const addTaskApi = (taskData) => api.post('/tasks', taskData);

export const updateTaskApi = (id, taskData) => api.put(`/tasks/${id}`, taskData);

export const updateTaskStatusApi = (id, status) => api.put(`/tasks/${id}/status`, { status });

export const deleteTaskApi = (id) => api.delete(`/tasks/${id}`);

export const fetchTaskApi = (id) => api.get(`/tasks/${id}`);

export const uploadAttachmentApi = (id, file) => {
  const formData = new FormData();
  formData.append('attachment', file);
  return api.post(`/tasks/${id}/attachment`, formData);
};
