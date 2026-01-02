import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  getToken, 
  getUser, 
  setToken, 
  setUser, 
  clearAuthData, 
  isAuthenticated as checkAuth 
} from '../utils/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const token = getToken();
    const userData = getUser();
    
    if (token && userData && checkAuth()) {
      setUserState(userData);
    } else {
      // Clear invalid/expired auth data
      clearAuthData();
    }
    
    setLoading(false);
  }, []);

  /**
   * Login method - Store JWT token and user data in localStorage
   * Called after successful login from backend
   * @param {string} token - JWT token from backend
   * @param {Object} userData - User data object (id, name, email, role)
   */
  const login = (token, userData) => {
    console.log('AuthContext: login() called with user:', userData);
    
    // Store in localStorage first
    setToken(token);
    setUser(userData);
    
    console.log('AuthContext: Stored in localStorage');
    console.log('AuthContext: Token stored:', !!getToken());
    console.log('AuthContext: User stored:', !!getUser());
    
    // Update state - this will trigger re-render and useEffect in Login component
    setUserState(userData);
    
    console.log('AuthContext: State updated with user data');
  };

  /**
   * Logout method - Clear token and user data from localStorage
   * Resets authentication state
   */
  const logout = () => {
    // Clear localStorage
    clearAuthData();
    
    // Reset state
    setUserState(null);
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isStudent: user?.role === 'student'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
