import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import '../styles/AdminDashboard.css';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [testScores, setTestScores] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [processingLeave, setProcessingLeave] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [dashboardRes, leavesRes, scoresRes] = await Promise.all([
        adminAPI.getDashboard(),
        adminAPI.getLeaveRequests(),
        adminAPI.getTestScores()
      ]);

      setDashboardData(dashboardRes.data);
      setLeaveRequests(leavesRes.data.leaves || []);
      setTestScores(scoresRes.data.scores || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveAction = async (leaveId, action) => {
    if (!window.confirm(`Are you sure you want to ${action} this leave request?`)) {
      return;
    }

    try {
      setProcessingLeave(leaveId);
      await adminAPI.updateLeaveStatus(leaveId, action);
      
      // Update local state
      setLeaveRequests(prev =>
        prev.map(leave =>
          leave.id === leaveId ? { ...leave, status: action } : leave
        )
      );

      alert(`Leave request ${action}d successfully!`);
    } catch (error) {
      console.error('Error updating leave status:', error);
      alert(`Failed to ${action} leave request. Please try again.`);
    } finally {
      setProcessingLeave(null);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge class
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-pending';
    }
  };

  // Chart Data Configurations
  const getStudentPerformanceChartData = () => {
    if (!dashboardData?.studentPerformance) {
      return {
        labels: [],
        datasets: []
      };
    }

    return {
      labels: dashboardData.studentPerformance.map(s => s.name || s.studentId),
      datasets: [
        {
          label: 'MCQ Score (%)',
          data: dashboardData.studentPerformance.map(s => s.mcqPercentage || 0),
          backgroundColor: 'rgba(79, 70, 229, 0.7)',
          borderColor: 'rgba(79, 70, 229, 1)',
          borderWidth: 2
        },
        {
          label: 'Coding Score (%)',
          data: dashboardData.studentPerformance.map(s => s.codingPercentage || 0),
          backgroundColor: 'rgba(16, 185, 129, 0.7)',
          borderColor: 'rgba(16, 185, 129, 1)',
          borderWidth: 2
        }
      ]
    };
  };

  const getTestCompletionChartData = () => {
    if (!dashboardData?.testCompletion) {
      return {
        labels: ['Completed', 'In Progress', 'Not Started'],
        datasets: [{
          data: [0, 0, 0],
          backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
          borderColor: ['#10b981', '#f59e0b', '#ef4444'],
          borderWidth: 2
        }]
      };
    }

    return {
      labels: ['Completed', 'In Progress', 'Not Started'],
      datasets: [{
        data: [
          dashboardData.testCompletion.completed || 0,
          dashboardData.testCompletion.inProgress || 0,
          dashboardData.testCompletion.notStarted || 0
        ],
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderWidth: 2
      }]
    };
  };

  const getMonthlyTrendsChartData = () => {
    if (!dashboardData?.monthlyTrends) {
      return {
        labels: [],
        datasets: []
      };
    }

    return {
      labels: dashboardData.monthlyTrends.map(m => m.month),
      datasets: [
        {
          label: 'Tests Conducted',
          data: dashboardData.monthlyTrends.map(m => m.tests || 0),
          borderColor: 'rgba(79, 70, 229, 1)',
          backgroundColor: 'rgba(79, 70, 229, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Average Score',
          data: dashboardData.monthlyTrends.map(m => m.averageScore || 0),
          borderColor: 'rgba(16, 185, 129, 1)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.4,
          fill: true
        }
      ]
    };
  };

  const getLeaveStatusChartData = () => {
    const pending = leaveRequests.filter(l => l.status === 'pending').length;
    const approved = leaveRequests.filter(l => l.status === 'approved').length;
    const rejected = leaveRequests.filter(l => l.status === 'rejected').length;

    return {
      labels: ['Pending', 'Approved', 'Rejected'],
      datasets: [{
        data: [pending, approved, rejected],
        backgroundColor: ['#f59e0b', '#10b981', '#ef4444'],
        borderColor: ['#f59e0b', '#10b981', '#ef4444'],
        borderWidth: 2
      }]
    };
  };

  // Chart Options
  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Student Performance Comparison',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      }
    }
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Monthly Trends',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper">
        <Sidebar />
        <main className="main-content">
          <div className="admin-dashboard">
            {/* Header */}
            <div className="dashboard-header">
              <div>
                <h1 className="dashboard-title">Admin Dashboard</h1>
                <p className="dashboard-subtitle">
                  Welcome back, {user?.name || 'Admin'}
                </p>
              </div>
              <div className="header-actions">
                <button className="btn btn-secondary" onClick={() => fetchDashboardData()}>
                  🔄 Refresh
                </button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card stat-primary">
                <div className="stat-icon">👥</div>
                <div className="stat-content">
                  <div className="stat-value">{dashboardData?.totalStudents || 0}</div>
                  <div className="stat-label">Total Students</div>
                </div>
              </div>
              <div className="stat-card stat-success">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <div className="stat-value">{dashboardData?.testsCompleted || 0}</div>
                  <div className="stat-label">Tests Completed</div>
                </div>
              </div>
              <div className="stat-card stat-warning">
                <div className="stat-icon">⏳</div>
                <div className="stat-content">
                  <div className="stat-value">{leaveRequests.filter(l => l.status === 'pending').length}</div>
                  <div className="stat-label">Pending Leaves</div>
                </div>
              </div>
              <div className="stat-card stat-info">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <div className="stat-value">{dashboardData?.averageScore || 0}%</div>
                  <div className="stat-label">Average Score</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="dashboard-tabs">
              <button 
                className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                📊 Overview
              </button>
              <button 
                className={`tab-button ${activeTab === 'leaves' ? 'active' : ''}`}
                onClick={() => setActiveTab('leaves')}
              >
                📝 Leave Requests
              </button>
              <button 
                className={`tab-button ${activeTab === 'scores' ? 'active' : ''}`}
                onClick={() => setActiveTab('scores')}
              >
                🎯 Test Scores
              </button>
              <button 
                className={`tab-button ${activeTab === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveTab('analytics')}
              >
                📈 Analytics
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="overview-section">
                  <div className="charts-grid">
                    <div className="chart-card">
                      <h3 className="chart-title">Test Completion Status</h3>
                      <div className="chart-container chart-small">
                        <Doughnut 
                          data={getTestCompletionChartData()} 
                          options={doughnutChartOptions}
                        />
                      </div>
                    </div>
                    <div className="chart-card">
                      <h3 className="chart-title">Leave Request Status</h3>
                      <div className="chart-container chart-small">
                        <Doughnut 
                          data={getLeaveStatusChartData()} 
                          options={doughnutChartOptions}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="quick-actions">
                    <h3 className="section-title">Quick Actions</h3>
                    <div className="actions-grid">
                      <button className="action-card" onClick={() => setActiveTab('leaves')}>
                        <span className="action-icon">📝</span>
                        <span className="action-label">Review Leave Requests</span>
                        <span className="action-badge">{leaveRequests.filter(l => l.status === 'pending').length}</span>
                      </button>
                      <button className="action-card" onClick={() => setActiveTab('scores')}>
                        <span className="action-icon">🎯</span>
                        <span className="action-label">View Test Scores</span>
                      </button>
                      <button className="action-card" onClick={() => navigate('/admin/students')}>
                        <span className="action-icon">👥</span>
                        <span className="action-label">Manage Students</span>
                      </button>
                      <button className="action-card" onClick={() => navigate('/admin/tests')}>
                        <span className="action-icon">📋</span>
                        <span className="action-label">Create Test</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Leave Requests Tab */}
              {activeTab === 'leaves' && (
                <div className="leaves-section">
                  <div className="section-header">
                    <h2 className="section-title">Leave Requests</h2>
                    <div className="section-filters">
                      <select className="filter-select">
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>

                  {leaveRequests.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">📝</div>
                      <h3 className="empty-title">No Leave Requests</h3>
                      <p className="empty-text">There are no leave requests at the moment.</p>
                    </div>
                  ) : (
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Student Name</th>
                            <th>From Date</th>
                            <th>To Date</th>
                            <th>Days</th>
                            <th>Reason</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {leaveRequests.map((leave) => (
                            <tr key={leave.id}>
                              <td>
                                <div className="student-info">
                                  <div className="student-avatar">
                                    {leave.studentName?.charAt(0) || 'S'}
                                  </div>
                                  <div>
                                    <div className="student-name">{leave.studentName || 'Unknown'}</div>
                                    <div className="student-email">{leave.studentEmail || ''}</div>
                                  </div>
                                </div>
                              </td>
                              <td>{formatDate(leave.fromDate)}</td>
                              <td>{formatDate(leave.toDate)}</td>
                              <td><span className="days-badge">{leave.days || 0} days</span></td>
                              <td>
                                <div className="reason-cell" title={leave.reason}>
                                  {leave.reason?.length > 50 
                                    ? leave.reason.substring(0, 50) + '...' 
                                    : leave.reason}
                                </div>
                              </td>
                              <td>
                                <span className={`status-badge ${getStatusClass(leave.status)}`}>
                                  {leave.status || 'Pending'}
                                </span>
                              </td>
                              <td>
                                {leave.status === 'pending' ? (
                                  <div className="action-buttons">
                                    <button
                                      className="btn btn-sm btn-success"
                                      onClick={() => handleLeaveAction(leave.id, 'approved')}
                                      disabled={processingLeave === leave.id}
                                    >
                                      ✓ Approve
                                    </button>
                                    <button
                                      className="btn btn-sm btn-danger"
                                      onClick={() => handleLeaveAction(leave.id, 'rejected')}
                                      disabled={processingLeave === leave.id}
                                    >
                                      ✗ Reject
                                    </button>
                                  </div>
                                ) : (
                                  <span className="text-muted">No actions</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Test Scores Tab */}
              {activeTab === 'scores' && (
                <div className="scores-section">
                  <div className="section-header">
                    <h2 className="section-title">Test Scores</h2>
                    <div className="section-filters">
                      <select className="filter-select">
                        <option value="all">All Tests</option>
                        <option value="mcq">MCQ Tests</option>
                        <option value="coding">Coding Tests</option>
                      </select>
                    </div>
                  </div>

                  {testScores.length === 0 ? (
                    <div className="empty-state">
                      <div className="empty-icon">🎯</div>
                      <h3 className="empty-title">No Test Scores</h3>
                      <p className="empty-text">No students have completed tests yet.</p>
                    </div>
                  ) : (
                    <div className="table-container">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Student Name</th>
                            <th>Test Name</th>
                            <th>MCQ Score</th>
                            <th>Coding Score</th>
                            <th>Overall</th>
                            <th>Status</th>
                            <th>Submitted</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {testScores.map((score) => (
                            <tr key={score.id}>
                              <td>
                                <div className="student-info">
                                  <div className="student-avatar">
                                    {score.studentName?.charAt(0) || 'S'}
                                  </div>
                                  <div>
                                    <div className="student-name">{score.studentName || 'Unknown'}</div>
                                    <div className="student-email">{score.studentEmail || ''}</div>
                                  </div>
                                </div>
                              </td>
                              <td>{score.testName || 'N/A'}</td>
                              <td>
                                <div className="score-cell">
                                  <span className="score-value">{score.mcqScore || 0}/{score.mcqTotal || 0}</span>
                                  <span className="score-percentage">({score.mcqPercentage || 0}%)</span>
                                </div>
                              </td>
                              <td>
                                <div className="score-cell">
                                  <span className="score-value">{score.codingScore || 0}/{score.codingTotal || 0}</span>
                                  <span className="score-percentage">({score.codingPercentage || 0}%)</span>
                                </div>
                              </td>
                              <td>
                                <div className="overall-score">
                                  <span className={`overall-percentage ${score.overallPercentage >= 60 ? 'pass' : 'fail'}`}>
                                    {score.overallPercentage || 0}%
                                  </span>
                                </div>
                              </td>
                              <td>
                                <span className={`status-badge ${score.overallPercentage >= 60 ? 'status-approved' : 'status-rejected'}`}>
                                  {score.overallPercentage >= 60 ? 'Passed' : 'Failed'}
                                </span>
                              </td>
                              <td>{formatDate(score.submittedAt)}</td>
                              <td>
                                <button
                                  className="btn btn-sm btn-secondary"
                                  onClick={() => navigate(`/result/${score.resultId}`)}
                                >
                                  View Details
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* Analytics Tab */}
              {activeTab === 'analytics' && (
                <div className="analytics-section">
                  <h2 className="section-title">Analytics & Reports</h2>
                  
                  <div className="charts-grid-large">
                    <div className="chart-card chart-full">
                      <h3 className="chart-title">Student Performance Comparison</h3>
                      <div className="chart-container chart-large">
                        <Bar 
                          data={getStudentPerformanceChartData()} 
                          options={barChartOptions}
                        />
                      </div>
                    </div>

                    <div className="chart-card chart-full">
                      <h3 className="chart-title">Monthly Trends</h3>
                      <div className="chart-container chart-large">
                        <Line 
                          data={getMonthlyTrendsChartData()} 
                          options={lineChartOptions}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Summary Stats */}
                  <div className="summary-stats">
                    <h3 className="section-title">Performance Summary</h3>
                    <div className="summary-grid">
                      <div className="summary-card">
                        <div className="summary-label">Highest Score</div>
                        <div className="summary-value">{dashboardData?.highestScore || 0}%</div>
                      </div>
                      <div className="summary-card">
                        <div className="summary-label">Lowest Score</div>
                        <div className="summary-value">{dashboardData?.lowestScore || 0}%</div>
                      </div>
                      <div className="summary-card">
                        <div className="summary-label">Pass Rate</div>
                        <div className="summary-value">{dashboardData?.passRate || 0}%</div>
                      </div>
                      <div className="summary-card">
                        <div className="summary-label">Avg Time Taken</div>
                        <div className="summary-value">{dashboardData?.avgTimeTaken || 0}m</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
