import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Jobs
  getJobs: () => apiClient.get('/jobs'),
  getJob: (id) => apiClient.get(`/jobs/${id}`),
  analyzeJob: (data) => apiClient.post('/jobs/analyze', data),
  updateStatus: (id, status) => apiClient.patch(`/jobs/${id}/status`, { status }),
  deleteJob: (id) => apiClient.delete(`/jobs/${id}`),
  generateCoverLetter: (id, data) => apiClient.post(`/jobs/${id}/cover-letter`, data),
  getStats: () => apiClient.get('/jobs/stats'),

  // Profile (Using localStorage for now as backend doesn't have a full User service yet)
  getProfile: () => {
    const profile = localStorage.getItem('userProfile');
    return profile ? JSON.parse(profile) : { name: '', experienceYears: 0, skills: [] };
  },
  saveProfile: (profile) => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    return Promise.resolve({ data: profile });
  }
};

export default api;
