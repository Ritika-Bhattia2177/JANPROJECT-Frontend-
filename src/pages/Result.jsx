import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import '../styles/Result.css';

const Result = () => {
  const { resultId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [resultData, setResultData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (resultId) {
      fetchResultData();
    } else {
      setError('No result ID provided');
      setLoading(false);
    }
  }, [resultId]);

  const fetchResultData = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getTestResult(resultId);
      setResultData(response.data.result);
    } catch (error) {
      console.error('Error fetching result:', error);
      setError('Failed to load test results. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Calculate percentages
  const getMCQPercentage = () => {
    if (!resultData?.mcqScore || !resultData?.mcqTotalMarks) return 0;
    return Math.round((resultData.mcqScore / resultData.mcqTotalMarks) * 100);
  };

  const getCodingPercentage = () => {
    if (!resultData?.codingScore || !resultData?.codingTotalMarks) return 0;
    return Math.round((resultData.codingScore / resultData.codingTotalMarks) * 100);
  };

  const getOverallPercentage = () => {
    if (!resultData) return 0;
    const totalScore = (resultData.mcqScore || 0) + (resultData.codingScore || 0);
    const totalMarks = (resultData.mcqTotalMarks || 0) + (resultData.codingTotalMarks || 0);
    if (totalMarks === 0) return 0;
    return Math.round((totalScore / totalMarks) * 100);
  };

  // Determine pass/fail status
  const getMCQStatus = () => {
    const percentage = getMCQPercentage();
    const threshold = resultData?.mcqPassPercentage || 60;
    return percentage >= threshold ? 'pass' : 'fail';
  };

  const getCodingStatus = () => {
    const percentage = getCodingPercentage();
    const threshold = resultData?.codingPassPercentage || 60;
    return percentage >= threshold ? 'pass' : 'fail';
  };

  const getOverallStatus = () => {
    const percentage = getOverallPercentage();
    const threshold = resultData?.overallPassPercentage || 60;
    return percentage >= threshold ? 'pass' : 'fail';
  };

  // Get eligibility result
  const getEligibilityResult = () => {
    if (!resultData) return { status: 'pending', message: '', icon: '⏳' };

    const mcqStatus = getMCQStatus();
    const codingStatus = getCodingStatus();
    const overallStatus = getOverallStatus();

    // Check if both tests were required
    const hasMCQ = resultData.mcqTotalMarks > 0;
    const hasCoding = resultData.codingTotalMarks > 0;

    if (hasMCQ && hasCoding) {
      // Both tests required
      if (mcqStatus === 'pass' && codingStatus === 'pass' && overallStatus === 'pass') {
        return {
          status: 'eligible',
          message: 'Congratulations! You are eligible for the next round.',
          icon: '🎉'
        };
      } else if (mcqStatus === 'fail' && codingStatus === 'fail') {
        return {
          status: 'not-eligible',
          message: 'Unfortunately, you did not meet the eligibility criteria in both tests.',
          icon: '❌'
        };
      } else if (mcqStatus === 'fail') {
        return {
          status: 'not-eligible',
          message: 'Unfortunately, you did not meet the MCQ test requirements.',
          icon: '❌'
        };
      } else if (codingStatus === 'fail') {
        return {
          status: 'not-eligible',
          message: 'Unfortunately, you did not meet the coding test requirements.',
          icon: '❌'
        };
      } else {
        return {
          status: 'not-eligible',
          message: 'Unfortunately, you did not meet the overall eligibility criteria.',
          icon: '❌'
        };
      }
    } else if (hasMCQ) {
      // Only MCQ test
      if (mcqStatus === 'pass') {
        return {
          status: 'eligible',
          message: 'Congratulations! You passed the MCQ test.',
          icon: '🎉'
        };
      } else {
        return {
          status: 'not-eligible',
          message: 'Unfortunately, you did not meet the MCQ test requirements.',
          icon: '❌'
        };
      }
    } else if (hasCoding) {
      // Only coding test
      if (codingStatus === 'pass') {
        return {
          status: 'eligible',
          message: 'Congratulations! You passed the coding test.',
          icon: '🎉'
        };
      } else {
        return {
          status: 'not-eligible',
          message: 'Unfortunately, you did not meet the coding test requirements.',
          icon: '❌'
        };
      }
    }

    return {
      status: 'pending',
      message: 'Your results are being processed.',
      icon: '⏳'
    };
  };

  // Get score class for styling
  const getScoreClass = (status) => {
    return status === 'pass' ? 'score-pass' : 'score-fail';
  };

  // Format time
  const formatTime = (seconds) => {
    if (!seconds) return '0m 0s';
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="page-container">
        <Navbar />
        <div className="content-wrapper">
          <Sidebar />
          <main className="main-content">
            <div className="error-container">
              <div className="error-icon">⚠️</div>
              <h2 className="error-title">Error Loading Results</h2>
              <p className="error-message">{error}</p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/student/dashboard')}
              >
                Back to Dashboard
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!resultData) {
    return (
      <div className="page-container">
        <Navbar />
        <div className="content-wrapper">
          <Sidebar />
          <main className="main-content">
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h2 className="empty-title">No Results Found</h2>
              <p className="empty-text">No test results available.</p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/student/dashboard')}
              >
                Back to Dashboard
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const eligibility = getEligibilityResult();
  const mcqPercentage = getMCQPercentage();
  const codingPercentage = getCodingPercentage();
  const overallPercentage = getOverallPercentage();
  const mcqStatus = getMCQStatus();
  const codingStatus = getCodingStatus();

  return (
    <div className="page-container">
      <Navbar />
      <div className="content-wrapper">
        <Sidebar />
        <main className="main-content">
          <div className="result-container">
            {/* Header */}
            <div className="result-header">
              <h1 className="result-title">Test Results</h1>
              <p className="result-subtitle">
                {resultData.testTitle || 'Assessment Test'}
              </p>
            </div>

            {/* Eligibility Card */}
            <div className={`eligibility-card eligibility-${eligibility.status}`}>
              <div className="eligibility-icon">{eligibility.icon}</div>
              <div className="eligibility-content">
                <h2 className="eligibility-status">
                  {eligibility.status === 'eligible' ? 'Eligible' : 
                   eligibility.status === 'not-eligible' ? 'Not Eligible' : 'Pending'}
                </h2>
                <p className="eligibility-message">{eligibility.message}</p>
              </div>
            </div>

            {/* Overall Score */}
            <div className="overall-score-card">
              <h3 className="card-title">Overall Performance</h3>
              <div className="overall-score-content">
                <div className="overall-score-circle">
                  <svg className="progress-ring" width="200" height="200">
                    <circle
                      className="progress-ring-circle-bg"
                      cx="100"
                      cy="100"
                      r="90"
                    />
                    <circle
                      className={`progress-ring-circle ${getScoreClass(getOverallStatus())}`}
                      cx="100"
                      cy="100"
                      r="90"
                      strokeDasharray={`${overallPercentage * 5.65} 565`}
                    />
                  </svg>
                  <div className="overall-score-text">
                    <div className="overall-percentage">{overallPercentage}%</div>
                    <div className="overall-label">Total Score</div>
                  </div>
                </div>
                <div className="overall-score-details">
                  <div className="score-detail-item">
                    <span className="detail-label">Total Score</span>
                    <span className="detail-value">
                      {(resultData.mcqScore || 0) + (resultData.codingScore || 0)} / {(resultData.mcqTotalMarks || 0) + (resultData.codingTotalMarks || 0)}
                    </span>
                  </div>
                  <div className="score-detail-item">
                    <span className="detail-label">Time Taken</span>
                    <span className="detail-value">
                      {formatTime((resultData.mcqTimeSpent || 0) + (resultData.codingTimeSpent || 0))}
                    </span>
                  </div>
                  <div className="score-detail-item">
                    <span className="detail-label">Submitted On</span>
                    <span className="detail-value">
                      {formatDate(resultData.submittedAt)}
                    </span>
                  </div>
                  {resultData.violations > 0 && (
                    <div className="score-detail-item">
                      <span className="detail-label">Violations</span>
                      <span className="detail-value violation-count">
                        {resultData.violations}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Test Scores Grid */}
            <div className="scores-grid">
              {/* MCQ Score Card */}
              {resultData.mcqTotalMarks > 0 && (
                <div className={`score-card ${getScoreClass(mcqStatus)}`}>
                  <div className="score-card-header">
                    <div className="score-icon">📝</div>
                    <h3 className="score-card-title">MCQ Test</h3>
                  </div>
                  <div className="score-card-body">
                    <div className="score-percentage-wrapper">
                      <div className="score-percentage">{mcqPercentage}%</div>
                      <div className="score-status-badge status-{mcqStatus}">
                        {mcqStatus === 'pass' ? '✓ Passed' : '✗ Failed'}
                      </div>
                    </div>
                    <div className="score-progress-bar">
                      <div 
                        className={`score-progress-fill ${getScoreClass(mcqStatus)}`}
                        style={{ width: `${mcqPercentage}%` }}
                      />
                    </div>
                    <div className="score-details">
                      <div className="score-detail-row">
                        <span className="detail-label">Score</span>
                        <span className="detail-value">
                          {resultData.mcqScore} / {resultData.mcqTotalMarks}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Questions Attempted</span>
                        <span className="detail-value">
                          {resultData.mcqAttempted || 0} / {resultData.mcqTotalQuestions || 0}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Correct Answers</span>
                        <span className="detail-value">
                          {resultData.mcqCorrect || 0}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Time Taken</span>
                        <span className="detail-value">
                          {formatTime(resultData.mcqTimeSpent)}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Pass Percentage</span>
                        <span className="detail-value">
                          {resultData.mcqPassPercentage || 60}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Coding Score Card */}
              {resultData.codingTotalMarks > 0 && (
                <div className={`score-card ${getScoreClass(codingStatus)}`}>
                  <div className="score-card-header">
                    <div className="score-icon">💻</div>
                    <h3 className="score-card-title">Coding Test</h3>
                  </div>
                  <div className="score-card-body">
                    <div className="score-percentage-wrapper">
                      <div className="score-percentage">{codingPercentage}%</div>
                      <div className="score-status-badge status-{codingStatus}">
                        {codingStatus === 'pass' ? '✓ Passed' : '✗ Failed'}
                      </div>
                    </div>
                    <div className="score-progress-bar">
                      <div 
                        className={`score-progress-fill ${getScoreClass(codingStatus)}`}
                        style={{ width: `${codingPercentage}%` }}
                      />
                    </div>
                    <div className="score-details">
                      <div className="score-detail-row">
                        <span className="detail-label">Score</span>
                        <span className="detail-value">
                          {resultData.codingScore} / {resultData.codingTotalMarks}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Problems Attempted</span>
                        <span className="detail-value">
                          {resultData.codingAttempted || 0} / {resultData.codingTotalProblems || 0}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Problems Solved</span>
                        <span className="detail-value">
                          {resultData.codingSolved || 0}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Time Taken</span>
                        <span className="detail-value">
                          {formatTime(resultData.codingTimeSpent)}
                        </span>
                      </div>
                      <div className="score-detail-row">
                        <span className="detail-label">Pass Percentage</span>
                        <span className="detail-value">
                          {resultData.codingPassPercentage || 60}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Additional Information */}
            {resultData.feedback && (
              <div className="feedback-card">
                <h3 className="card-title">Feedback</h3>
                <p className="feedback-text">{resultData.feedback}</p>
              </div>
            )}

            {/* Violations Information */}
            {resultData.violations > 0 && (
              <div className="violations-card">
                <h3 className="card-title">⚠️ Test Violations</h3>
                <p className="violations-text">
                  {resultData.violations} violation(s) were detected during your test. 
                  This may affect your eligibility.
                </p>
                {resultData.violationDetails && resultData.violationDetails.length > 0 && (
                  <ul className="violations-list">
                    {resultData.violationDetails.map((violation, index) => (
                      <li key={index} className="violation-item">
                        <span className="violation-type">
                          {violation.type.replace(/_/g, ' ').toUpperCase()}
                        </span>
                        <span className="violation-time">
                          {new Date(violation.timestamp).toLocaleTimeString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="result-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => navigate('/student/dashboard')}
              >
                Back to Dashboard
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => window.print()}
              >
                Print Results
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Result;
