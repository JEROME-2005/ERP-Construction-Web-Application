import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // You can add auth tokens here
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Server responded with error
            console.error('API Error:', error.response.data);
        } else if (error.request) {
            // Request made but no response
            console.error('Network Error:', error.message);
        } else {
            console.error('Error:', error.message);
        }
        return Promise.reject(error);
    }
);

// Project API calls
export const projectAPI = {
    getAll: () => api.get('/projects'),
    getById: (id) => api.get(`/projects/${id}`),
    create: (data) => api.post('/projects', data),
    update: (id, data) => api.put(`/projects/${id}`, data),
    delete: (id) => api.delete(`/projects/${id}`),
};

// Billing API calls
export const billingAPI = {
    getAll: () => api.get('/billing'),
    getById: (id) => api.get(`/billing/${id}`),
    create: (data) => api.post('/billing', data),
    update: (id, data) => api.put(`/billing/${id}`, data),
    delete: (id) => api.delete(`/billing/${id}`),
};

// RFI API calls
export const rfiAPI = {
    getAll: () => api.get('/rfi'),
    getById: (id) => api.get(`/rfi/${id}`),
    create: (data) => api.post('/rfi', data),
    update: (id, data) => api.put(`/rfi/${id}`, data),
    delete: (id) => api.delete(`/rfi/${id}`),
};

export default api;