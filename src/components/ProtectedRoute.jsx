import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getToken, isAuthenticated as checkToken } from '../utils/auth';
import Loader from './Loader';

/**
 * ProtectedRoute Component
 * 
 * Restricts access to routes based on authentication status and user roles.
 * 
 * @param {ReactNode} children - The component to render if access is granted
 * @param {string} role - Single required role (e.g., 'admin' or 'student')
 * @param {Array<string>} allowedRoles - Array of allowed roles for the route
 * 
 * @example
 * // Single role protection
 * <Route path="/admin/*" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
 * 
 * // Multiple roles allowed
 * <Route path="/profile" element={<ProtectedRoute allowedRoles={['admin', 'student']}><Profile /></ProtectedRoute>} />
 * 
 * // Any authenticated user
 * <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
 */
const ProtectedRoute = ({ children, role, allowedRoles = [] }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  // Check JWT token validity on mount and when location changes
  useEffect(() => {
    const token = getToken();
    const tokenValid = checkToken();
    
    console.log('ProtectedRoute: Checking auth on', location.pathname);
    console.log('ProtectedRoute: Token exists:', !!token);
    console.log('ProtectedRoute: Token valid:', tokenValid);
    console.log('ProtectedRoute: User from context:', user);
    console.log('ProtectedRoute: isAuthenticated:', isAuthenticated);
    
    if (token && !tokenValid) {
      // Token exists but is expired or invalid
      console.warn('JWT token is invalid or expired');
    }
  }, [location.pathname, user, isAuthenticated]);

  // Show loader while checking authentication status
  if (loading) {
    console.log('ProtectedRoute: Still loading auth state...');
    return <Loader />;
  }

  // Check if JWT token exists in localStorage
  const token = getToken();
  
  console.log('ProtectedRoute: Final check - token:', !!token, 'isAuth:', isAuthenticated, 'user:', !!user);
  
  // Redirect unauthenticated users to login page
  // No token OR not authenticated OR no user data
  if (!token || !isAuthenticated || !user) {
    console.log('ProtectedRoute: Redirecting to login - missing auth');
    // Save the attempted URL to redirect back after successful login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  console.log('ProtectedRoute: Access granted to', location.pathname);

  // Role-based access control
  if (role && user.role !== role) {
    // Redirect to appropriate dashboard based on user role
    if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (user.role === 'student') {
      return <Navigate to="/student/dashboard" replace />;
    }
    // Fallback to login if role is not recognized
    return <Navigate to="/login" replace />;
  }

  // Check if route allows multiple roles
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on user role
    if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (user.role === 'student') {
      return <Navigate to="/student/dashboard" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  // User is authenticated and has correct role - render the protected content
  return children;
};

export default ProtectedRoute;
