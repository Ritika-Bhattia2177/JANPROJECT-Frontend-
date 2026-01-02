import axios from 'axios';
import { getToken, clearAuthData, isAuthenticated } from '../utils/auth';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - Automatically attach JWT token from localStorage as Bearer token
api.interceptors.request.use(
  (config) => {
    // Get JWT token from localStorage
    const token = getToken();
    
    // If token exists and is valid, attach to Authorization header
    if (token && isAuthenticated()) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle 401 unauthorized responses globally
api.interceptors.response.use(
  (response) => {
    // Return successful response as-is
    return response;
  },
  (error) => {
    // Handle different error scenarios
    if (error.response) {
      // Server responded with an error status
      
      // Handle 401 Unauthorized - Token expired, invalid, or missing
      if (error.response.status === 401) {
        console.warn('401 Unauthorized: Token expired or invalid');
        
        // Clear all authentication data from localStorage
        clearAuthData();
        
        // Redirect to login page
        // Store current location to redirect back after login
        const currentPath = window.location.pathname;
        if (currentPath !== '/login' && currentPath !== '/register') {
          window.location.href = `/login?redirect=${encodeURIComponent(currentPath)}`;
        } else {
          window.location.href = '/login';
        }
      }
      
      // Handle 403 Forbidden - User doesn't have permission
      if (error.response.status === 403) {
        console.error('403 Forbidden: Access denied');
        // Could show a toast notification or redirect to unauthorized page
      }
      
      // Handle 404 Not Found
      if (error.response.status === 404) {
        console.error('404 Not Found:', error.config.url);
      }
      
      // Handle 500 Internal Server Error
      if (error.response.status === 500) {
        console.error('500 Internal Server Error');
      }
    } else if (error.request) {
      // Request was made but no response received (network error)
      console.error('Network error: No response from server');
    } else {
      // Something happened in setting up the request
      console.error('Error setting up request:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  updatePassword: (passwords) => api.put('/auth/update-password', passwords)
};

// Leave APIs
export const leaveAPI = {
  applyLeave: (leaveData) => api.post('/leave/apply', leaveData),
  getMyLeaves: () => api.get('/leave/my-leaves'),
  getAllLeaves: () => api.get('/leave/all'),
  getLeaveById: (leaveId) => api.get(`/leave/${leaveId}`),
  updateLeaveStatus: (leaveId, status) => api.put(`/leave/${leaveId}/status`, { status }),
  deleteLeave: (leaveId) => api.delete(`/leave/${leaveId}`)
};

// Test APIs
export const testAPI = {
  // MCQ Tests
  generateMCQ: (params) => api.get('/test/mcq/generate', { params }),
  startMCQTest: (leaveId) => api.post('/test/mcq/start', { leaveId }),
  submitMCQ: (data) => api.post('/test/mcq/submit', data),
  evaluateMCQPreview: (data) => api.post('/test/mcq/evaluate', data),
  
  // Coding Tests
  generateCoding: (params) => api.get('/test/coding/generate', { params }),
  submitCoding: (data) => api.post('/test/coding/submit', data),
  
  // Results
  getTestResult: (leaveId) => api.get(`/test/results/${leaveId}`)
};

// Admin APIs
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getAnalytics: () => api.get('/admin/analytics'),
  getAllStudents: () => api.get('/admin/students'),
  getAllLeaveRequests: (params) => api.get('/admin/leaves', { params }),
  approveLeave: (leaveId, data) => api.put(`/admin/leaves/${leaveId}/approve`, data),
  rejectLeave: (leaveId, data) => api.put(`/admin/leaves/${leaveId}/reject`, data)
};

// Student APIs (aliases for compatibility with existing components)
export const studentAPI = {
  getDashboard: () => api.get('/student/dashboard'), // Get student dashboard with stats
  getProfile: () => api.get('/student/profile'), // Get student profile
  getLeaves: () => api.get('/student/leaves'), // Get leave history
  getLeaveHistory: (params) => api.get('/student/leaves', { params }), // With filters
  applyLeave: (leaveData) => api.post('/leave/apply', leaveData),
  getTests: () => api.get('/leave/my-leaves'), // Returns leaves which have test status
  getTestDetails: (testId) => api.get(`/leave/${testId}`),
  submitTest: (testId, data) => api.post('/test/mcq/submit', { ...data, leaveId: testId }),
  getTestResult: (resultId) => api.get(`/test/results/${resultId}`)
};

export default api;
