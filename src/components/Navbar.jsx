import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin, isStudent } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* App Title/Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <span className="logo-icon">🎓</span>
          <span className="logo-text">EduPortal</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <div className="menu-toggle" onClick={toggleMobileMenu}>
          <span className={isMobileMenuOpen ? 'bar bar-1 active' : 'bar bar-1'}></span>
          <span className={isMobileMenuOpen ? 'bar bar-2 active' : 'bar bar-2'}></span>
          <span className={isMobileMenuOpen ? 'bar bar-3 active' : 'bar bar-3'}></span>
        </div>

        {/* Navigation Menu */}
        <div className={isMobileMenuOpen ? 'navbar-menu active' : 'navbar-menu'}>
          {isAuthenticated && (
            <>
              {/* Student Navigation */}
              {isStudent && (
                <>
                  <Link 
                    to="/student/dashboard" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/apply-leave" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Apply Leave
                  </Link>
                  <Link 
                    to="/result" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Results
                  </Link>
                </>
              )}

              {/* Admin Navigation */}
              {isAdmin && (
                <>
                  <Link 
                    to="/admin/dashboard" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/admin/students" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Students
                  </Link>
                  <Link 
                    to="/admin/tests" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Tests
                  </Link>
                  <Link 
                    to="/admin/leaves" 
                    className="navbar-link"
                    onClick={closeMobileMenu}
                  >
                    Leave Requests
                  </Link>
                </>
              )}

              {/* User Info & Logout */}
              <div className="navbar-user">
                <span className="user-info">
                  <span className="user-icon">👤</span>
                  <span className="user-name">{user?.name || user?.email}</span>
                  <span className="user-role">({user?.role})</span>
                </span>
                <button 
                  className="btn-logout" 
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </>
          )}

          {/* Public Navigation (Not Logged In) */}
          {!isAuthenticated && (
            <>
              <Link 
                to="/login" 
                className="navbar-link"
                onClick={closeMobileMenu}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="navbar-link"
                onClick={closeMobileMenu}
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
