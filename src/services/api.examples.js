/**
 * AXIOS CONFIGURATION EXAMPLES
 * 
 * This file demonstrates how the Axios instance is configured to:
 * 1. Automatically attach JWT token from localStorage as Bearer token
 * 2. Handle 401 unauthorized responses globally
 */

import { authAPI, leaveAPI, testAPI, adminAPI } from './api';

// ============================================
// HOW IT WORKS - AUTOMATIC TOKEN ATTACHMENT
// ============================================

/*
When you make ANY API request using the configured axios instance,
the JWT token is AUTOMATICALLY attached to the Authorization header.

Request Interceptor Flow:
1. You call: authAPI.getMe()
2. Interceptor gets token from localStorage
3. Interceptor adds: Authorization: "Bearer <token>"
4. Request is sent with token attached
*/

// ============================================
// EXAMPLE 1: Making API Calls (Token Auto-Attached)
// ============================================

async function getUserProfile() {
  try {
    // ✅ Token is AUTOMATICALLY attached from localStorage
    // You don't need to manually add Authorization header
    const response = await authAPI.getMe();
    
    console.log('User data:', response.data);
  } catch (error) {
    console.error('Error:', error);
    // If 401, user is automatically logged out and redirected to /login
  }
}

async function getMyLeaves() {
  try {
    // ✅ Token automatically attached
    const response = await leaveAPI.getMyLeaves();
    
    console.log('Leaves:', response.data);
  } catch (error) {
    // 401 errors are handled globally
    console.error('Error:', error);
  }
}

async function getDashboard() {
  try {
    // ✅ Token automatically attached
    const response = await adminAPI.getDashboard();
    
    console.log('Dashboard data:', response.data);
  } catch (error) {
    // If 403, user doesn't have admin permission
    // If 401, token expired - user logged out automatically
    console.error('Error:', error);
  }
}

// ============================================
// EXAMPLE 2: What Happens Behind the Scenes
// ============================================

/*
BEFORE (Without Interceptor):
---------------------------------
const response = await axios.get('/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${getToken()}`  // ← Manual token attachment
  }
});

AFTER (With Interceptor):
---------------------------------
const response = await authAPI.getMe();  // ← Token attached automatically!

Request sent with headers:
{
  'Content-Type': 'application/json',
  'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIs...'  // ← Auto-attached
}
*/

// ============================================
// EXAMPLE 3: Global 401 Error Handling
// ============================================

/*
When server returns 401 Unauthorized:
1. Response interceptor catches it
2. Calls clearAuthData() - removes token and user data from localStorage
3. Redirects to /login with current path as redirect parameter
4. User sees login page with option to return to previous page after login

This happens AUTOMATICALLY for all API calls.
You don't need to handle 401 in every component.
*/

async function protectedOperation() {
  try {
    const response = await leaveAPI.applyLeave({
      fromDate: '2025-01-01',
      toDate: '2025-01-05',
      reason: 'Vacation'
    });
    
    console.log('Leave applied:', response.data);
  } catch (error) {
    if (error.response?.status === 401) {
      // This code rarely runs because 401 is handled globally
      // User is already logged out and redirected to /login
      console.log('You will be redirected to login...');
    } else {
      // Handle other errors (400, 403, 500, etc.)
      console.error('Error:', error.response?.data?.message);
    }
  }
}

// ============================================
// EXAMPLE 4: React Component Usage
// ============================================

/*
import React, { useEffect, useState } from 'react';
import { leaveAPI } from '../services/api';

function MyLeavesComponent() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      // ✅ Token automatically attached from localStorage
      const response = await leaveAPI.getMyLeaves();
      
      setLeaves(response.data.data);
    } catch (error) {
      // If 401: User already logged out and redirected
      // If other error: Handle it here
      if (error.response?.status !== 401) {
        setError(error.response?.data?.message || 'Failed to fetch leaves');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {leaves.map(leave => (
        <div key={leave.id}>{leave.reason}</div>
      ))}
    </div>
  );
}
*/

// ============================================
// EXAMPLE 5: Error Status Handling
// ============================================

async function handleDifferentErrors() {
  try {
    const response = await adminAPI.approveLeave('leave123', {
      adminComment: 'Approved'
    });
    
    console.log('Success:', response.data);
  } catch (error) {
    if (error.response) {
      switch (error.response.status) {
        case 400:
          // Bad request - validation error
          console.error('Validation error:', error.response.data.message);
          break;
          
        case 401:
          // Unauthorized - handled globally, user already logged out
          console.log('Token expired, redirecting to login...');
          break;
          
        case 403:
          // Forbidden - user doesn't have permission
          console.error('Access denied:', error.response.data.message);
          break;
          
        case 404:
          // Not found
          console.error('Resource not found');
          break;
          
        case 500:
          // Server error
          console.error('Server error, please try again later');
          break;
          
        default:
          console.error('Error:', error.response.data.message);
      }
    } else if (error.request) {
      // Network error - no response from server
      console.error('Network error: Cannot connect to server');
    } else {
      // Other errors
      console.error('Error:', error.message);
    }
  }
}

// ============================================
// EXAMPLE 6: Login Flow with Auto-Redirection
// ============================================

/*
Scenario: User's token expires while browsing /student/dashboard

1. User tries to fetch data: leaveAPI.getMyLeaves()
2. Server returns 401 (token expired)
3. Response interceptor catches 401
4. Interceptor calls clearAuthData() - clears localStorage
5. Interceptor redirects: window.location.href = '/login?redirect=/student/dashboard'
6. User logs in
7. After successful login, redirect to /student/dashboard
*/

// ============================================
// EXAMPLE 7: Multiple Simultaneous Requests
// ============================================

async function fetchDashboardData() {
  try {
    // All requests will have token automatically attached
    const [profile, leaves, analytics] = await Promise.all([
      authAPI.getMe(),
      leaveAPI.getMyLeaves(),
      adminAPI.getAnalytics()
    ]);
    
    console.log('Profile:', profile.data);
    console.log('Leaves:', leaves.data);
    console.log('Analytics:', analytics.data);
    
    // If ANY request returns 401, user is logged out once
    // Other requests will also fail but logout only happens once
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
  }
}

// ============================================
// WHAT GETS SENT IN REQUESTS
// ============================================

/*
Every API request includes these headers:

Headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6InVzZXIxMjMiLCJyb2xlIjoic3R1ZGVudCIsImlhdCI6MTYwOTQ1OTIwMCwiZXhwIjoxNjA5NTQ1NjAwfQ.abc123...'
}

The token is retrieved from localStorage key: 'auth_token'
If token doesn't exist, Authorization header is not added
If token exists but is expired, backend will return 401
*/

// ============================================
// BENEFITS OF THIS CONFIGURATION
// ============================================

/*
✅ No need to manually add Authorization header to every request
✅ Token automatically synced from localStorage
✅ Consistent token handling across all API calls
✅ Global 401 error handling - logout and redirect automatically
✅ Cleaner component code - no repetitive error handling
✅ Better user experience - automatic session expiration handling
✅ Redirect with return URL - users return to where they were after login
*/

export default {
  getUserProfile,
  getMyLeaves,
  getDashboard,
  protectedOperation,
  handleDifferentErrors,
  fetchDashboardData
};
