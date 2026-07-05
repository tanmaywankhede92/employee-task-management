import api from '../api/axios';

export const fetchEmployeesApi = (params) => api.get('/employees', { params });

export const addEmployeeApi = (employeeData) => api.post('/employees', employeeData);

export const updateEmployeeApi = (id, employeeData) => api.put(`/employees/${id}`, employeeData);

export const deleteEmployeeApi = (id) => api.delete(`/employees/${id}`);

export const fetchEmployeeApi = (id) => api.get(`/employees/${id}`);
