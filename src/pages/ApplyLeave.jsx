import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../styles/Dashboard.css';
import '../styles/Form.css';

const ApplyLeave = () => {

  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    reason: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [leaves, setLeaves] = useState([]);
  const [loadingLeaves, setLoadingLeaves] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Fetch existing leaves
  const fetchLeaves = async () => {
    try {
      setLoadingLeaves(true);
      const response = await studentAPI.getLeaves();
      console.log('Leaves response:', response.data);
      // Backend returns { success, data: leaves }
      setLeaves(response.data.data || []);
    } catch (error) {
      console.error('Error fetching leaves:', error);
      setErrorMessage('Failed to load leave history');
    } finally {
      setLoadingLeaves(false);
    }
  };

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
    // Clear messages
    if (errorMessage) setErrorMessage('');
    if (successMessage) setSuccessMessage('');
  };

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // From date validation
    if (!formData.fromDate) {
      newErrors.fromDate = 'Start date is required';
    } else {
      const fromDate = new Date(formData.fromDate);
      if (fromDate < today) {
        newErrors.fromDate = 'Start date cannot be in the past';
      }
    }

    // To date validation
    if (!formData.toDate) {
      newErrors.toDate = 'End date is required';
    } else if (formData.fromDate) {
      const fromDate = new Date(formData.fromDate);
      const toDate = new Date(formData.toDate);
      if (toDate < fromDate) {
        newErrors.toDate = 'End date must be after start date';
      }
      // Check for maximum leave duration (e.g., 30 days)
      const daysDiff = Math.ceil((toDate - fromDate) / (1000 * 60 * 60 * 24));
      if (daysDiff > 30) {
        newErrors.toDate = 'Leave duration cannot exceed 30 days';
      }
    }

    // Reason validation
    if (!formData.reason.trim()) {
      newErrors.reason = 'Reason is required';
    } else if (formData.reason.trim().length < 10) {
      newErrors.reason = 'Reason must be at least 10 characters';
    } else if (formData.reason.trim().length > 500) {
      newErrors.reason = 'Reason must not exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Calculate number of days
  const calculateDays = () => {
    if (formData.fromDate && formData.toDate) {
      const fromDate = new Date(formData.fromDate);
      const toDate = new Date(formData.toDate);
      const daysDiff = Math.ceil((toDate - fromDate) / (1000 * 60 * 60 * 24)) + 1;
      return daysDiff > 0 ? daysDiff : 0;
    }
    return 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Submit leave request
      await studentAPI.applyLeave({
        fromDate: formData.fromDate,
        toDate: formData.toDate,
        reason: formData.reason.trim(),
        days: calculateDays()
      });

      // Show success message
      setSuccessMessage('Leave request submitted successfully! Your status is set to TESTING.');
      
      // Reset form
      setFormData({
        fromDate: '',
        toDate: '',
        reason: ''
      });

      // Refresh leaves list
      fetchLeaves();

      // Scroll to top to show success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Error submitting leave:', error);
      
      // Handle different error scenarios
      if (error.response) {
        if (error.response.status === 400) {
          setErrorMessage(error.response.data?.message || 'Invalid leave request. Please check your dates.');
        } else if (error.response.status === 409) {
          setErrorMessage('You already have a pending or approved leave for these dates.');
        } else if (error.response.data?.message) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage('Failed to submit leave request. Please try again.');
        }
      } else if (error.request) {
        setErrorMessage('Unable to connect to server. Please check your connection.');
      } else {
        setErrorMessage('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Get status badge class
  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'status-approved';
      case 'rejected':
        return 'status-rejected';
      case 'testing':
        return 'status-testing';
      case 'pending':
      default:
        return 'status-pending';
    }
  };

  // Get status emoji
  const getStatusEmoji = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return '✅';
      case 'rejected':
        return '❌';
      case 'testing':
        return '🔄';
      case 'pending':
      default:
        return '⏳';
    }
  };

  // Filter leaves by status
  const getFilteredLeaves = () => {
    if (filterStatus === 'all') {
      return leaves;
    }
    return leaves.filter(leave => leave.status?.toLowerCase() === filterStatus.toLowerCase());
  };

  const days = calculateDays();
  const filteredLeaves = getFilteredLeaves();

  return (
    <div className="layout-with-sidebar">
      <Sidebar />
      <div className="sidebar-content">
        <Navbar />
        
        <div className="dashboard-container">
          {/* Header */}
          <div className="page-header">
            <div>
              <h1 className="page-title">📝 Apply for Leave</h1>
              <p className="page-subtitle">Submit your leave request for approval</p>
            </div>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="alert alert-success">
              <span className="alert-icon">✅</span>
              <span>{successMessage}</span>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="form-layout">
            {/* Leave Application Form */}
            <div className="form-card">
              <div className="form-card-header">
                <h2 className="form-card-title">Leave Application Form</h2>
                <p className="form-card-subtitle">Fill in the details below</p>
              </div>

              <form onSubmit={handleSubmit} className="leave-form">
                {/* From Date */}
                <div className="form-group">
                  <label htmlFor="fromDate" className="form-label">
                    From Date <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id="fromDate"
                    name="fromDate"
                    className={`form-input ${errors.fromDate ? 'input-error' : ''}`}
                    value={formData.fromDate}
                    onChange={handleChange}
                    min={getTodayDate()}
                    disabled={isLoading}
                  />
                  {errors.fromDate && (
                    <span className="error-message">{errors.fromDate}</span>
                  )}
                </div>

                {/* To Date */}
                <div className="form-group">
                  <label htmlFor="toDate" className="form-label">
                    To Date <span className="required">*</span>
                  </label>
                  <input
                    type="date"
                    id="toDate"
                    name="toDate"
                    className={`form-input ${errors.toDate ? 'input-error' : ''}`}
                    value={formData.toDate}
                    onChange={handleChange}
                    min={formData.fromDate || getTodayDate()}
                    disabled={isLoading}
                  />
                  {errors.toDate && (
                    <span className="error-message">{errors.toDate}</span>
                  )}
                </div>

                {/* Days Calculation */}
                {days > 0 && (
                  <div className="info-box">
                    <span className="info-icon">📅</span>
                    <span className="info-text">
                      Total Days: <strong>{days} day{days !== 1 ? 's' : ''}</strong>
                    </span>
                  </div>
                )}

                {/* Reason */}
                <div className="form-group">
                  <label htmlFor="reason" className="form-label">
                    Reason for Leave <span className="required">*</span>
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    className={`form-textarea ${errors.reason ? 'input-error' : ''}`}
                    placeholder="Please provide a detailed reason for your leave request..."
                    value={formData.reason}
                    onChange={handleChange}
                    rows="5"
                    disabled={isLoading}
                  />
                  {errors.reason && (
                    <span className="error-message">{errors.reason}</span>
                  )}
                  <small className="form-hint">
                    {formData.reason.length}/500 characters (minimum 10 required)
                  </small>
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner"></span>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>📤</span>
                        <span>Submit Leave Request</span>
                      </>
                    )}
                  </button>
                  <Link
                    to="/student/dashboard"
                    className="btn btn-secondary btn-lg"
                    style={{ textDecoration: 'none', textAlign: 'center' }}
                  >
                    Cancel
                  </Link>
                </div>
              </form>
            </div>

            {/* Leave History */}
            <div className="history-card">
              <div className="history-header">
                <div>
                  <h3 className="history-title">📋 Leave History</h3>
                  <p className="history-subtitle">Your recent leave requests</p>
                </div>
                
                {/* Status Filter */}
                <div className="status-filter">
                  <button 
                    className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('all')}
                  >
                    All ({leaves.length})
                  </button>
                  <button 
                    className={`filter-btn ${filterStatus === 'testing' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('testing')}
                  >
                    🔄 Testing ({leaves.filter(l => l.status === 'testing').length})
                  </button>
                  <button 
                    className={`filter-btn ${filterStatus === 'pending' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('pending')}
                  >
                    ⏳ Pending ({leaves.filter(l => l.status === 'pending').length})
                  </button>
                  <button 
                    className={`filter-btn ${filterStatus === 'approved' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('approved')}
                  >
                    ✅ Approved ({leaves.filter(l => l.status === 'approved').length})
                  </button>
                  <button 
                    className={`filter-btn ${filterStatus === 'rejected' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('rejected')}
                  >
                    ❌ Rejected ({leaves.filter(l => l.status === 'rejected').length})
                  </button>
                </div>
              </div>

              {loadingLeaves ? (
                <div className="loading-state">
                  <span className="spinner-sm"></span>
                  <span>Loading leave history...</span>
                </div>
              ) : filteredLeaves.length > 0 ? (
                <div className="leave-list">
                  {filteredLeaves.map((leave, index) => (
                    <div key={leave._id || index} className={`leave-item ${leave.status?.toLowerCase()}`}>
                      <div className="leave-item-header">
                        <span className={`status-badge ${getStatusClass(leave.status)}`}>
                          {getStatusEmoji(leave.status)} {leave.status?.toUpperCase() || 'PENDING'}
                        </span>
                        <span className="leave-date">
                          Applied: {new Date(leave.createdAt || Date.now()).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="leave-item-body">
                        <div className="leave-dates">
                          <span className="date-label">📅</span>
                          <span className="date-range">
                            {new Date(leave.fromDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })} 
                            {' - '} 
                            {new Date(leave.toDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </span>
                          <span className="date-days">
                            ({leave.days || Math.ceil((new Date(leave.toDate) - new Date(leave.fromDate)) / (1000 * 60 * 60 * 24)) + 1} days)
                          </span>
                        </div>
                        <p className="leave-reason">
                          <strong>Reason:</strong> {leave.reason}
                        </p>
                        {leave.adminRemarks && (
                          <div className="admin-remarks">
                            <strong>Admin Remarks:</strong> {leave.adminRemarks}
                          </div>
                        )}
                        {leave.approvedBy && (
                          <div className="approved-by">
                            <small>Approved by: {leave.approvedBy?.name || 'Admin'}</small>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state-sm">
                  <span className="empty-icon-sm">📝</span>
                  <p className="empty-text-sm">
                    {filterStatus === 'all' 
                      ? 'No leave requests yet. Submit your first leave application above!' 
                      : `No ${filterStatus} leave requests found`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;
