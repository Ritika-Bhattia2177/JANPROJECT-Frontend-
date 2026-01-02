/**
 * AUTH UTILITY USAGE EXAMPLES
 * 
 * This file demonstrates how to use the authentication utility functions
 * for JWT token and user data management.
 */

import { 
  login, 
  logout, 
  getToken, 
  getUser, 
  isAuthenticated,
  getAuthHeader 
} from './auth';

// ============================================
// EXAMPLE 1: LOGIN - After successful API call
// ============================================

async function handleLoginSuccess() {
  // After successful login API call, you'll receive:
  const apiResponse = {
    success: true,
    message: "Login successful",
    data: {
      token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      user: {
        id: "user123",
        name: "John Doe",
        email: "john@example.com",
        role: "student"
      }
    }
  };

  // Extract token and user data
  const { token, user } = apiResponse.data;

  // Store JWT token and user data in localStorage
  login(token, user);
  
  // ✅ Now stored in localStorage:
  // - auth_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  // - user_data: {"id":"user123","name":"John Doe","email":"john@example.com","role":"student"}
}

// ============================================
// EXAMPLE 2: LOGOUT - Clear all auth data
// ============================================

function handleLogout() {
  // Clear JWT token and user data from localStorage
  logout();
  
  // ✅ Removes from localStorage:
  // - auth_token
  // - user_data
  
  // Redirect to login page
  window.location.href = '/login';
}

// ============================================
// EXAMPLE 3: CHECK AUTHENTICATION STATUS
// ============================================

function checkUserAuth() {
  // Check if user is authenticated (has valid, non-expired token)
  const authenticated = isAuthenticated();
  
  if (authenticated) {
    console.log('✅ User is authenticated');
  } else {
    console.log('❌ User is not authenticated or token expired');
    // Redirect to login
    window.location.href = '/login';
  }
}

// ============================================
// EXAMPLE 4: GET USER DATA
// ============================================

function displayUserInfo() {
  // Get user data from localStorage
  const user = getUser();
  
  if (user) {
    console.log('User ID:', user.id);
    console.log('Name:', user.name);
    console.log('Email:', user.email);
    console.log('Role:', user.role);
  } else {
    console.log('No user data found');
  }
}

// ============================================
// EXAMPLE 5: MAKE AUTHENTICATED API REQUEST
// ============================================

async function makeAuthenticatedRequest() {
  const token = getToken();
  
  if (!token) {
    console.error('No token found. Please login.');
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/api/leave/my-leaves', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`  // ← Include JWT token
      }
    });

    const data = await response.json();
    console.log('API Response:', data);
  } catch (error) {
    console.error('API Error:', error);
  }
}

// ============================================
// EXAMPLE 6: USING getAuthHeader() HELPER
// ============================================

async function makeAuthenticatedRequestV2() {
  try {
    const response = await fetch('http://localhost:5000/api/leave/my-leaves', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader()  // ← Automatically adds Authorization header
      }
    });

    const data = await response.json();
    console.log('API Response:', data);
  } catch (error) {
    console.error('API Error:', error);
  }
}

// ============================================
// EXAMPLE 7: USING WITH AXIOS
// ============================================

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to every request automatically
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 errors (expired token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============================================
// EXAMPLE 8: REACT COMPONENT USAGE
// ============================================

/*
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

function LoginComponent() {
  const navigate = useNavigate();
  const { login } = useAuth();  // ← Get login method from context
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Call login API
      const response = await authAPI.login({ email, password });
      
      // Extract token and user data
      const { token, user } = response.data.data;
      
      // Store in localStorage (calls login from auth.js)
      login(token, user);
      
      // Redirect based on role
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Email"
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}

function LogoutButton() {
  const navigate = useNavigate();
  const { logout } = useAuth();  // ← Get logout method from context

  const handleLogout = () => {
    logout();  // Clear token and user data from localStorage
    navigate('/login');
  };

  return <button onClick={handleLogout}>Logout</button>;
}
*/

// ============================================
// WHAT GETS STORED IN LOCALSTORAGE
// ============================================

/*
After successful login, localStorage contains:

Key: "auth_token"
Value: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXIxMjMiLCJyb2xlIjoic3R1ZGVudCIsImlhdCI6MTYwOTQ1OTIwMCwiZXhwIjoxNjA5NTQ1NjAwfQ.abc123..."

Key: "user_data"
Value: '{"id":"user123","name":"John Doe","email":"john@example.com","role":"student"}'

After logout, both are removed from localStorage.
*/

export default {
  handleLoginSuccess,
  handleLogout,
  checkUserAuth,
  displayUserInfo,
  makeAuthenticatedRequest,
  makeAuthenticatedRequestV2
};
