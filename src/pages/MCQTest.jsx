import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentAPI, testAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Timer from '../components/Timer';
import Loader from '../components/Loader';
import { preventCheating, cleanupCheatingPrevention, getViolationMessage } from '../utils/antiCheat';
import '../styles/Test.css';

const MCQTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [testData, setTestData] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [violations, setViolations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  // Fetch test data
  useEffect(() => {
    if (testId) {
      fetchTestData();
    } else {
      // If no testId, show available tests
      fetchAvailableTests();
    }
  }, [testId]);

  // Setup anti-cheat mechanisms with enhanced violation handling
  useEffect(() => {
    if (testStarted && questions.length > 0) {
      const cleanup = preventCheating(
        (violationData) => {
          console.log('Violation detected:', violationData);
          
          // Update violations list
          setViolations(prev => [...prev, violationData]);
          
          // Get user-friendly message
          const message = getViolationMessage(violationData.type);
          
          // Show warning banner
          setWarningMessage(
            `⚠️ ${message}\n` +
            `Violation ${violationData.totalViolations} of 3.\n` +
            `${violationData.remainingAttempts} attempt(s) remaining.`
          );
          setShowWarning(true);
          
          // Hide warning after 5 seconds
          setTimeout(() => setShowWarning(false), 5000);
          
          // Auto-submit on max violations
          if (violationData.shouldAutoSubmit) {
            handleAutoSubmit(violationData);
          }
        },
        {
          maxViolations: 3,
          warningThreshold: 1,
          enableFullscreen: false,
          enableTextSelection: false,
          trackViolationHistory: true
        }
      );

      return () => {
        cleanup();
        cleanupCheatingPrevention();
      };
    }
  }, [testStarted, questions]);

  const fetchAvailableTests = async () => {
    try {
      const response = await studentAPI.getTests();
      const mcqTests = response.data.tests?.filter(t => t.type === 'mcq') || [];
      if (mcqTests.length > 0) {
        navigate(`/mcq-test/${mcqTests[0].id}`);
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error('Error fetching tests:', error);
      setLoading(false);
    }
  };

  const fetchTestData = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getTestDetails(testId);
      const data = response.data;
      
      setTestData(data.test);
      setQuestions(data.test.questions || []);
      setTimeLeft(data.test.duration * 60); // Convert minutes to seconds
      
      // Initialize answers object
      const initialAnswers = {};
      data.test.questions?.forEach(q => {
        initialAnswers[q.id] = null;
      });
      setAnswers(initialAnswers);
    } catch (error) {
      console.error('Error fetching test:', error);
      alert('Failed to load test. Please try again.');
      navigate('/student/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const startTest = async () => {
    try {
      await testAPI.startTest(testId);
      setTestStarted(true);
    } catch (error) {
      console.error('Error starting test:', error);
      alert('Failed to start test. Please try again.');
    }
  };

  // Timer countdown
  useEffect(() => {
    if (testStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [testStarted, timeLeft]);

  const handleAutoSubmit = useCallback((violationData = null) => {
    if (!isSubmitting) {
      const reason = violationData ? 'violations' : 'timeout';
      const message = violationData 
        ? `⛔ TEST AUTO-SUBMITTED\n\nMaximum violations exceeded!\nTotal violations: ${violationData.totalViolations}\n\nYour test has been automatically submitted.`
        : 'Time is up! Your test has been submitted automatically.';
      
      handleSubmit(true, reason, message);
    }
  }, [isSubmitting]);

  const handleAnswerSelect = (optionId) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestionIndex].id]: optionId
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleQuestionJump = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleSubmit = async (isAutoSubmit = false, autoSubmitReason = '', message = '') => {
    const confirmSubmit = isAutoSubmit || window.confirm(
      'Are you sure you want to submit the test? You cannot change your answers after submission.'
    );

    if (!confirmSubmit) return;

    setIsSubmitting(true);

    try {
      const response = await studentAPI.submitTest(testId, {
        answers,
        violations: violations.map(v => ({
          type: v.type,
          timestamp: v.timestamp,
          totalViolations: v.totalViolations
        })),
        totalViolations: violations.length,
        timeSpent: (testData.duration * 60) - timeLeft,
        isAutoSubmit,
        autoSubmitReason: autoSubmitReason || (isAutoSubmit ? 'timeout' : 'manual')
      });

      alert(message || (isAutoSubmit 
        ? 'Time is up! Your test has been submitted automatically.' 
        : 'Test submitted successfully!')
      );
      
      navigate(`/result/${response.data.resultId}`);
    } catch (error) {
      console.error('Error submitting test:', error);
      alert('Failed to submit test. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!testId || questions.length === 0) {
    return (
      <div className="test-container">
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2 className="empty-title">No MCQ Tests Available</h2>
          <p className="empty-text">There are no MCQ tests available at the moment.</p>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/student/dashboard')}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!testStarted) {
    return (
      <div className="test-container">
        <div className="test-instructions-card">
          <div className="instructions-header">
            <h1 className="instructions-title">📝 {testData?.title || 'MCQ Test'}</h1>
            <p className="instructions-subtitle">{testData?.description}</p>
          </div>

          <div className="test-info-grid">
            <div className="test-info-item">
              <span className="info-icon">📊</span>
              <div className="info-details">
                <span className="info-label">Total Questions</span>
                <span className="info-value">{questions.length}</span>
              </div>
            </div>
            <div className="test-info-item">
              <span className="info-icon">⏱️</span>
              <div className="info-details">
                <span className="info-label">Duration</span>
                <span className="info-value">{testData?.duration} minutes</span>
              </div>
            </div>
            <div className="test-info-item">
              <span className="info-icon">💯</span>
              <div className="info-details">
                <span className="info-label">Total Marks</span>
                <span className="info-value">{testData?.totalMarks || questions.length}</span>
              </div>
            </div>
          </div>

          <div className="instructions-section">
            <h3 className="section-title">📋 Instructions</h3>
            <ul className="instructions-list">
              <li>Read each question carefully before selecting an answer</li>
              <li>You can navigate between questions using Next/Previous buttons</li>
              <li>You can change your answers before submitting the test</li>
              <li>The test will be auto-submitted when time runs out</li>
              <li>Do not switch tabs or minimize the browser</li>
              <li>Do not copy or paste text during the test</li>
              <li>Any violation will be recorded and may affect your score</li>
            </ul>
          </div>

          <div className="instructions-warning">
            <span className="warning-icon">⚠️</span>
            <p className="warning-text">
              Once you start the test, the timer will begin and cannot be paused. 
              Make sure you have a stable internet connection.
            </p>
          </div>

          <button 
            className="btn btn-primary btn-lg btn-start"
            onClick={startTest}
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const answeredCount = Object.values(answers).filter(a => a !== null).length;

  return (
    <div className="test-container test-active">
      {/* Warning Banner */}
      {showWarning && (
        <div className="warning-banner violation-warning">
          <div className="warning-content">
            <span className="warning-icon">⚠️</span>
            <div className="warning-text">
              {warningMessage.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Violation Counter */}
      {violations.length > 0 && (
        <div style={{ 
          position: 'fixed', 
          top: '80px', 
          right: '20px', 
          zIndex: 1000,
          backgroundColor: 'white',
          padding: '1rem',
          borderRadius: '0.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          minWidth: '200px'
        }}>
          <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#374151' }}>
            Violations: {violations.length} / 3
          </h4>
          <div style={{
            width: '100%',
            height: '8px',
            backgroundColor: '#f3f4f6',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(violations.length / 3) * 100}%`,
              height: '100%',
              backgroundColor: violations.length <= 1 ? '#10b981' : 
                               violations.length === 2 ? '#f59e0b' : '#ef4444',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      )}

      {/* Test Header */}
      <div className="test-header">
        <div className="test-header-left">
          <h2 className="test-title">{testData?.title}</h2>
          <div className="test-meta">
            <span className="meta-item">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="meta-separator">•</span>
            <span className="meta-item">
              Answered: {answeredCount}/{questions.length}
            </span>
          </div>
        </div>
        <div className="test-header-right">
          <Timer timeLeft={timeLeft} />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="test-progress-bar">
        <div 
          className="test-progress-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Content */}
      <div className="test-content">
        <div className="question-card">
          <div className="question-header">
            <span className="question-number">Question {currentQuestionIndex + 1}</span>
            <span className="question-marks">{currentQuestion.marks || 1} Mark(s)</span>
          </div>
          
          <h3 className="question-text">{currentQuestion.question}</h3>

          {/* Options */}
          <div className="options-list">
            {currentQuestion.options?.map((option, index) => (
              <div 
                key={option.id || index}
                className={`option-item ${answers[currentQuestion.id] === option.id ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(option.id)}
              >
                <div className="option-radio">
                  <div className="radio-dot"></div>
                </div>
                <div className="option-content">
                  <span className="option-label">{String.fromCharCode(65 + index)}.</span>
                  <span className="option-text">{option.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="question-actions">
            <button
              className="btn btn-secondary"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              ← Previous
            </button>
            
            {currentQuestionIndex === questions.length - 1 ? (
              <button
                className="btn btn-success"
                onClick={() => handleSubmit(false)}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </button>
            ) : (
              <button
                className="btn btn-primary"
                onClick={handleNext}
              >
                Next →
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <div className="question-navigator">
          <h4 className="navigator-title">All Questions</h4>
          <div className="question-grid">
            {questions.map((q, index) => (
              <button
                key={q.id || index}
                className={`question-btn ${
                  index === currentQuestionIndex ? 'active' : ''
                } ${
                  answers[q.id] !== null ? 'answered' : ''
                }`}
                onClick={() => handleQuestionJump(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          
          <div className="navigator-legend">
            <div className="legend-item">
              <div className="legend-box legend-answered"></div>
              <span className="legend-text">Answered</span>
            </div>
            <div className="legend-item">
              <div className="legend-box legend-current"></div>
              <span className="legend-text">Current</span>
            </div>
            <div className="legend-item">
              <div className="legend-box legend-unanswered"></div>
              <span className="legend-text">Unanswered</span>
            </div>
          </div>

          <button
            className="btn btn-danger btn-block mt-3"
            onClick={() => handleSubmit(false)}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Test'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MCQTest;
