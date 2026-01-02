import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { studentAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import '../styles/Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await studentAPI.getDashboard();
      
      console.log('Dashboard data received:', response.data);
      
      if (response.data.success) {
        setDashboardData(response.data.data);
        setLeaveHistory(response.data.data.recentLeaves || []);
      } else {
        setError('Failed to load dashboard data');
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError(error.response?.data?.message || 'Failed to load dashboard data. Please refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  // Default data if API fails or no data
  const leaveStatus = dashboardData?.leaveStatus || {
    totalLeaves: 0,
    approvedLeaves: 0,
    pendingLeaves: 0,
    rejectedLeaves: 0,
    availableLeaves: 12
  };

  const testProgress = dashboardData?.testProgress || {
    totalTests: 0,
    completedTests: 0,
    pendingTests: 0,
    averageScore: 0
  };

  const latestScores = dashboardData?.latestScores || [];

  const getScoreClass = (score) => {
    if (score >= 90) return 'score-excellent';
    if (score >= 75) return 'score-good';
    if (score >= 60) return 'score-average';
    return 'score-poor';
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Average';
    return 'Needs Improvement';
  };

  return (
    <div className="layout-with-sidebar">
      <Sidebar />
      <div className="sidebar-content">
        <Navbar />
        
        <div className="dashboard-container">
          {/* Header */}
          <div className="dashboard-header">
            <div>
              <h1 className="dashboard-title">
                Welcome back, {user?.name || 'Student'}! 👋
              </h1>
              <p className="dashboard-subtitle">
                Here's what's happening with your account today
              </p>
            </div>
            <div className="dashboard-actions">
              <Link to="/student/apply-leave" className="btn btn-primary">
                📝 Apply Leave
              </Link>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Stats Cards Row */}
          <div className="stats-grid">
            {/* Leave Status Card */}
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon stat-icon-primary">
                  <span>🗓️</span>
                </div>
                <h3 className="stat-title">Leave Status</h3>
              </div>
              <div className="stat-body">
                <div className="stat-main">
                  <div className="stat-number">{leaveStatus.availableLeaves}</div>
                  <div className="stat-label">Available Leaves</div>
                </div>
                <div className="stat-details">
                  <div className="stat-item">
                    <span className="stat-badge stat-badge-success">
                      ✓ {leaveStatus.approvedLeaves} Approved
                    </span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-badge stat-badge-warning">
                      ⏳ {leaveStatus.pendingLeaves} Pending
                    </span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-badge stat-badge-danger">
                      ✗ {leaveStatus.rejectedLeaves} Rejected
                    </span>
                  </div>
                </div>
              </div>
              <div className="stat-footer">
                <Link to="/student/apply-leave" className="stat-link">
                  View all requests →
                </Link>
              </div>
            </div>

            {/* Test Progress Card */}
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon stat-icon-secondary">
                  <span>📊</span>
                </div>
                <h3 className="stat-title">Test Progress</h3>
              </div>
              <div className="stat-body">
                <div className="stat-main">
                  <div className="stat-number">{testProgress.completedTests}/{testProgress.totalTests}</div>
                  <div className="stat-label">Tests Completed</div>
                </div>
                <div className="stat-details">
                  <div className="stat-item">
                    <span className="stat-badge stat-badge-info">
                      📝 {testProgress.pendingTests} Pending
                    </span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-badge stat-badge-success">
                      📈 {testProgress.averageScore}% Average
                    </span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${testProgress.totalTests > 0 
                        ? (testProgress.completedTests / testProgress.totalTests) * 100 
                        : 0}%` 
                    }}
                  ></div>
                </div>
              </div>
              <div className="stat-footer">
                <Link to="/student/dashboard" className="stat-link">
                  View all tests →
                </Link>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="stat-card">
              <div className="stat-header">
                <div className="stat-icon stat-icon-success">
                  <span>⚡</span>
                </div>
                <h3 className="stat-title">Quick Actions</h3>
              </div>
              <div className="stat-body">
                <div className="quick-actions">
                  <Link to="/student/mcq-test" className="quick-action-btn">
                    <span className="action-icon">✍️</span>
                    <span className="action-text">Take MCQ Test</span>
                  </Link>
                  <Link to="/student/coding-test" className="quick-action-btn">
                    <span className="action-icon">💻</span>
                    <span className="action-text">Coding Test</span>
                  </Link>
                  <Link to="/student/dashboard" className="quick-action-btn">
                    <span className="action-icon">📈</span>
                    <span className="action-text">View Results</span>
                  </Link>
                  <Link to="/student/apply-leave" className="quick-action-btn">
                    <span className="action-icon">📝</span>
                    <span className="action-text">Apply Leave</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Latest Test Scores Section */}
          <div className="section-card">
            <div className="section-header">
              <div>
                <h2 className="section-title">📈 Latest Test Scores</h2>
                <p className="section-subtitle">Your recent test performance</p>
              </div>
              <Link to="/student/dashboard" className="btn btn-secondary btn-sm">
                View All
              </Link>
            </div>

            {latestScores.length > 0 ? (
              <div className="scores-grid">
                {latestScores.map((test, index) => (
                  <div key={index} className="score-card">
                    <div className="score-header">
                      <div className="score-type">
                        <span className="type-icon">
                          {test.type === 'mcq' ? '✍️' : '💻'}
                        </span>
                        <span className="type-text">
                          {test.type === 'mcq' ? 'MCQ Test' : 'Coding Test'}
                        </span>
                      </div>
                      <span className={`score-badge ${getScoreClass(test.score)}`}>
                        {test.score}%
                      </span>
                    </div>
                    <div className="score-body">
                      <h4 className="score-title">{test.testName || 'Untitled Test'}</h4>
                      <div className="score-meta">
                        <span className="meta-item">
                          📅 {new Date(test.date).toLocaleDateString()}
                        </span>
                        <span className="meta-item">
                          ⏱️ {test.duration || 'N/A'}
                        </span>
                      </div>
                      <div className="score-label-badge">
                        {getScoreLabel(test.score)}
                      </div>
                    </div>
                    <div className="score-footer">
                      <Link 
                        to={`/result/${test.id}`} 
                        className="score-link"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3 className="empty-title">No test scores yet</h3>
                <p className="empty-text">
                  Complete your first test to see your scores here
                </p>
                <div className="empty-actions">
                  <Link to="/student/mcq-test" className="btn btn-primary">
                    Take MCQ Test
                  </Link>
                  <Link to="/student/coding-test" className="btn btn-secondary">
                    Take Coding Test
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Leave History Section */}
          <div className="section-card">
            <div className="section-header">
              <div>
                <h2 className="section-title">📋 Recent Leave Requests</h2>
                <p className="section-subtitle">Your leave application history</p>
              </div>
              <Link to="/apply-leave" className="btn btn-secondary btn-sm">
                View All
              </Link>
            </div>

            {leaveHistory.length > 0 ? (
              <div className="leave-history-list">
                {leaveHistory.map((leave, index) => (
                  <div key={index} className="leave-item">
                    <div className="leave-info">
                      <div className="leave-header">
                        <h4 className="leave-title">{leave.reason || 'Leave Request'}</h4>
                        <span className={`status-badge status-${leave.status}`}>
                          {leave.status === 'pending' && '⏳ Pending'}
                          {leave.status === 'testing' && '✍️ Testing'}
                          {leave.status === 'approved' && '✓ Approved'}
                          {leave.status === 'rejected' && '✗ Rejected'}
                        </span>
                      </div>
                      <div className="leave-details">
                        <span className="leave-date">
                          📅 {new Date(leave.fromDate).toLocaleDateString()} - {new Date(leave.toDate).toLocaleDateString()}
                        </span>
                        <span className="leave-duration">
                          🕒 {Math.ceil((new Date(leave.toDate) - new Date(leave.fromDate)) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                      {leave.adminComment && (
                        <div className="leave-comment">
                          <strong>Admin Comment:</strong> {leave.adminComment}
                        </div>
                      )}
                      {leave.testResult && (
                        <div className="leave-test-result">
                          <span className="test-score">
                            Score: {leave.testResult.finalScore}%
                          </span>
                          <span className={`test-result-badge ${leave.testResult.result === 'pass' ? 'result-pass' : 'result-fail'}`}>
                            {leave.testResult.result === 'pass' ? '✓ Passed' : '✗ Failed'}
                          </span>
                        </div>
                      )}
                      {leave.canTakeTest && (
                        <div className="leave-action">
                          <Link to={`/mcq-test/${leave._id}`} className="btn btn-primary btn-sm">
                            Take Test
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3 className="empty-title">No leave requests yet</h3>
                <p className="empty-text">
                  You haven't applied for any leaves. Click below to apply for your first leave.
                </p>
                <div className="empty-actions">
                  <Link to="/apply-leave" className="btn btn-primary">
                    Apply Leave
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Additional Info Section */}
          <div className="info-cards-grid">
            <div className="info-card info-card-primary">
              <div className="info-icon">💡</div>
              <div className="info-content">
                <h4 className="info-title">Need Help?</h4>
                <p className="info-text">
                  Contact your instructor or check the help center for assistance.
                </p>
              </div>
            </div>
            <div className="info-card info-card-secondary">
              <div className="info-icon">🎯</div>
              <div className="info-content">
                <h4 className="info-title">Pro Tip</h4>
                <p className="info-text">
                  Complete all pending tests before the deadline to maintain your progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
