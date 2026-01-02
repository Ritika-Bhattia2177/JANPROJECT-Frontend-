import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { isAdmin, isStudent, user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || '👤'}
          </div>
          {!isCollapsed && (
            <div className="user-details">
              <h3 className="user-name">{user?.name}</h3>
              <p className="user-role">{user?.role}</p>
            </div>
          )}
        </div>
        <button 
          className="sidebar-toggle" 
          onClick={toggleSidebar}
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? '»' : '«'}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <nav className="sidebar-nav">
        {/* Student Navigation */}
        {isStudent && (
          <>
            <NavLink 
              to="/student/dashboard" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Dashboard"
            >
              <span className="link-icon">📊</span>
              {!isCollapsed && <span className="link-text">Dashboard</span>}
            </NavLink>

            <NavLink 
              to="/student/apply-leave" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Apply Leave"
            >
              <span className="link-icon">📝</span>
              {!isCollapsed && <span className="link-text">Apply Leave</span>}
            </NavLink>

            <NavLink 
              to="/student/dashboard" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Test Status"
            >
              <span className="link-icon">📈</span>
              {!isCollapsed && <span className="link-text">Test Status</span>}
            </NavLink>

            <NavLink 
              to="/student/mcq-test" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="MCQ Tests"
            >
              <span className="link-icon">✍️</span>
              {!isCollapsed && <span className="link-text">MCQ Tests</span>}
            </NavLink>

            <NavLink 
              to="/student/coding-test" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Coding Tests"
            >
              <span className="link-icon">💻</span>
              {!isCollapsed && <span className="link-text">Coding Tests</span>}
            </NavLink>
          </>
        )}

        {/* Admin Navigation */}
        {isAdmin && (
          <>
            <NavLink 
              to="/admin/dashboard" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Dashboard"
            >
              <span className="link-icon">📊</span>
              {!isCollapsed && <span className="link-text">Dashboard</span>}
            </NavLink>

            <NavLink 
              to="/admin/requests" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Requests"
            >
              <span className="link-icon">📋</span>
              {!isCollapsed && <span className="link-text">Requests</span>}
            </NavLink>

            <NavLink 
              to="/admin/analytics" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Analytics"
            >
              <span className="link-icon">📈</span>
              {!isCollapsed && <span className="link-text">Analytics</span>}
            </NavLink>

            <NavLink 
              to="/admin/students" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Students"
            >
              <span className="link-icon">👥</span>
              {!isCollapsed && <span className="link-text">Students</span>}
            </NavLink>

            <NavLink 
              to="/admin/tests" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Tests"
            >
              <span className="link-icon">📝</span>
              {!isCollapsed && <span className="link-text">Tests</span>}
            </NavLink>

            <NavLink 
              to="/admin/leaves" 
              className={({ isActive }) => 
                isActive ? 'sidebar-link active' : 'sidebar-link'
              }
              title="Leave Requests"
            >
              <span className="link-icon">🗓️</span>
              {!isCollapsed && <span className="link-text">Leave Requests</span>}
            </NavLink>
          </>
        )}
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        {!isCollapsed && (
          <div className="sidebar-info">
            <p className="info-text">v1.0.0</p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
