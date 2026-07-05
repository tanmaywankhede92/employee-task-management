import api from '../api/axios';

export const fetchReportApi = (type) => api.get(`/reports/${type}`);

export const exportReportApi = (format, type) => api.get(`/reports/export/${format}?type=${type}`, {
  responseType: 'blob'
});
