import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import '../styles/Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, user } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // Redirect if already authenticated - runs on mount only
  useEffect(() => {
    console.log('Checking auth on mount:', { isAuthenticated, user });
    if (isAuthenticated && user && user.role) {
      console.log('User already authenticated, redirecting...');
      if (user.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (user.role === 'student') {
        navigate('/student/dashboard', { replace: true });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount to check if already logged in

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    // Clear API error
    if (apiError) {
      setApiError('');
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    // Validate form
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    setIsLoading(true);
    console.log('Attempting login with:', { email: formData.email });

    try {
      // Call login API
      const response = await authAPI.login({
        email: formData.email.trim(),
        password: formData.password
      });

      console.log('Login API response:', response);

      // Backend returns: { success: true, message: "...", data: { token, user } }
      // Extract token and user data from response
      if (!response.data || !response.data.data) {
        throw new Error('Invalid response structure from server');
      }

      const { token, user: userData } = response.data.data;

      if (!token || !userData) {
        throw new Error('Missing token or user data in response');
      }

      console.log('Login successful! User:', userData);
      console.log('Token received:', token.substring(0, 20) + '...');
      console.log('User role:', userData.role);

      // Store JWT token and user data in localStorage using AuthContext
      console.log('BEFORE login() call');
      login(token, userData);
      console.log('AFTER login() call');

      console.log('Token and user stored in localStorage');
      console.log('Verifying storage - Token:', localStorage.getItem('auth_token') ? 'STORED ✅' : 'NOT STORED ❌');
      console.log('Verifying storage - User:', localStorage.getItem('user_data') ? 'STORED ✅' : 'NOT STORED ❌');
      
      // Parse and log stored user data
      const storedUser = localStorage.getItem('user_data');
      if (storedUser) {
        console.log('Stored user data:', JSON.parse(storedUser));
      }
      
      // Small delay to ensure localStorage write completes
      console.log('Setting timeout for redirect...');
      setTimeout(() => {
        console.log('⏰ Timeout fired! Now redirecting to dashboard...');
        console.log('User role from userData:', userData.role);
        
        // Use window.location for hard redirect to ensure state is fully loaded
        if (userData.role === 'admin') {
          console.log('👉 Redirecting to ADMIN dashboard');
          console.log('🔄 window.location.href = "/admin/dashboard"');
          window.location.href = '/admin/dashboard';
        } else if (userData.role === 'student') {
          console.log('👉 Redirecting to STUDENT dashboard');
          console.log('🔄 window.location.href = "/student/dashboard"');
          window.location.href = '/student/dashboard';
        } else {
          console.log('👉 Unknown role, redirecting to home');
          console.log('🔄 window.location.href = "/"');
          window.location.href = '/';
        }
        console.log('✅ Redirect command executed!');
      }, 100);
    } catch (error) {
      console.error('Login error details:', error);
      console.error('Error response:', error.response);
      console.error('Error request:', error.request);
      
      // Handle different error scenarios
      if (error.response) {
        // Server responded with error
        if (error.response.status === 401) {
          setApiError('Invalid email or password. Please check your credentials.');
        } else if (error.response.status === 404) {
          setApiError('User not found. Please register first.');
        } else if (error.response.data?.message) {
          setApiError(error.response.data.message);
        } else {
          setApiError('Login failed. Please try again.');
        }
      } else if (error.request) {
        // Request made but no response
        setApiError('Unable to connect to server. Please make sure the backend is running on http://localhost:5000');
      } else {
        // Other errors
        setApiError(error.message || 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">🎓</div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Login to access your account</p>
        </div>

        {/* API Error Alert */}
        {apiError && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            <span>{apiError}</span>
          </div>
        )}

        {/* Login Form */}
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-input ${errors.email ? 'input-error' : ''}`}
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              autoComplete="email"
              autoFocus
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className={`form-input ${errors.password ? 'input-error' : ''}`}
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
              autoComplete="current-password"
            />
            {errors.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          {/* Forgot Password Link */}
          <div className="form-extra">
            <Link to="/forgot-password" className="link-secondary">
              Forgot Password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                <span>Logging in...</span>
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="auth-footer">
          <p className="footer-text">
            Don't have an account?{' '}
            <Link to="/register" className="link-primary">
              Register here
            </Link>
          </p>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="auth-background">
        <div className="auth-circle auth-circle-1"></div>
        <div className="auth-circle auth-circle-2"></div>
        <div className="auth-circle auth-circle-3"></div>
      </div>
    </div>
  );
};

export default Login;
