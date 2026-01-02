// LocalStorage keys
const TOKEN_KEY = 'auth_token';
const USER_KEY = 'user_data';

/**
 * Store JWT token in localStorage after successful login
 * @param {string} token - JWT token from backend
 */
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

/**
 * Get JWT token from localStorage
 * @returns {string|null} JWT token or null if not found
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Remove JWT token from localStorage
 */
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

/**
 * Store user data in localStorage after successful login
 * @param {Object} userData - User data object (id, name, email, role)
 */
export const setUser = (userData) => {
  localStorage.setItem(USER_KEY, JSON.stringify(userData));
};

/**
 * Get user data from localStorage
 * @returns {Object|null} User data object or null if not found
 */
export const getUser = () => {
  const userData = localStorage.getItem(USER_KEY);
  return userData ? JSON.parse(userData) : null;
};

/**
 * Remove user data from localStorage
 */
export const removeUser = () => {
  localStorage.removeItem(USER_KEY);
};

/**
 * Check if user is authenticated (has valid token)
 * @returns {boolean} True if authenticated, false otherwise
 */
export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;

  try {
    // Check if token is expired
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp * 1000; // Convert to milliseconds
    
    // If token is expired, clean up
    if (Date.now() >= expiry) {
      clearAuthData();
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error checking token validity:', error);
    clearAuthData();
    return false;
  }
};

/**
 * Get user info from JWT token payload
 * @returns {Object|null} User info or null if token invalid
 */
export const getUserFromToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      id: payload.id,
      role: payload.role
    };
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

/**
 * Login user - Store token and user data after successful authentication
 * @param {string} token - JWT token from backend
 * @param {Object} userData - User data (id, name, email, role)
 */
export const login = (token, userData) => {
  setToken(token);
  setUser(userData);
};

/**
 * Logout user - Clear all authentication data from localStorage
 */
export const logout = () => {
  clearAuthData();
};

/**
 * Clear all authentication data from localStorage
 */
export const clearAuthData = () => {
  removeToken();
  removeUser();
};

/**
 * Get Authorization header for API requests
 * @returns {Object} Authorization header object or empty object
 */
export const getAuthHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};
