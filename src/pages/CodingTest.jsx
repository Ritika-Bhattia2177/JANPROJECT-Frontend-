import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentAPI, testAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Timer from '../components/Timer';
import Loader from '../components/Loader';
import { preventCheating, cleanupCheatingPrevention } from '../utils/antiCheat';
import '../styles/Test.css';
import '../styles/CodingTest.css';

const CodingTest = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [testData, setTestData] = useState(null);
  const [problems, setProblems] = useState([]);
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [solutions, setSolutions] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [violations, setViolations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  // Programming languages
  const languages = [
    { id: 'javascript', name: 'JavaScript', icon: '🟨' },
    { id: 'python', name: 'Python', icon: '🐍' },
    { id: 'java', name: 'Java', icon: '☕' },
    { id: 'cpp', name: 'C++', icon: '⚙️' },
    { id: 'c', name: 'C', icon: '🔧' }
  ];

  // Fetch test data
  useEffect(() => {
    if (testId) {
      fetchTestData();
    } else {
      fetchAvailableTests();
    }
  }, [testId]);

  // Setup anti-cheat mechanisms
  useEffect(() => {
    if (testStarted && problems.length > 0) {
      const handleViolation = (violationType) => {
        setViolations(prev => [...prev, {
          type: violationType,
          timestamp: new Date().toISOString()
        }]);
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 3000);
      };

      const cleanup = preventCheating(handleViolation);

      return () => {
        cleanup();
        cleanupCheatingPrevention();
      };
    }
  }, [testStarted, problems]);

  const fetchAvailableTests = async () => {
    try {
      const response = await studentAPI.getTests();
      const codingTests = response.data.tests?.filter(t => t.type === 'coding') || [];
      if (codingTests.length > 0) {
        navigate(`/coding-test/${codingTests[0].id}`);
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
      setProblems(data.test.problems || []);
      setTimeLeft(data.test.duration * 60);
      
      // Initialize solutions object with empty code for each problem and language
      const initialSolutions = {};
      data.test.problems?.forEach(p => {
        initialSolutions[p.id] = {
          javascript: '',
          python: '',
          java: '',
          cpp: '',
          c: ''
        };
      });
      setSolutions(initialSolutions);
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

  const handleAutoSubmit = useCallback(() => {
    if (!isSubmitting) {
      handleSubmit(true);
    }
  }, [isSubmitting]);

  const handleCodeChange = (value) => {
    setSolutions(prev => ({
      ...prev,
      [problems[currentProblemIndex].id]: {
        ...prev[problems[currentProblemIndex].id],
        [selectedLanguage]: value
      }
    }));
  };

  const handleLanguageChange = (langId) => {
    setSelectedLanguage(langId);
  };

  const handleProblemChange = (index) => {
    setCurrentProblemIndex(index);
  };

  const handleSubmit = async (isAutoSubmit = false) => {
    const confirmSubmit = isAutoSubmit || window.confirm(
      'Are you sure you want to submit the test? You cannot change your code after submission.'
    );

    if (!confirmSubmit) return;

    setIsSubmitting(true);

    try {
      const response = await studentAPI.submitTest(testId, {
        solutions,
        violations,
        timeSpent: (testData.duration * 60) - timeLeft,
        isAutoSubmit,
        selectedLanguage
      });

      alert(isAutoSubmit 
        ? 'Time is up! Your test has been submitted automatically.' 
        : 'Test submitted successfully!'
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

  if (!testId || problems.length === 0) {
    return (
      <div className="test-container">
        <div className="empty-state">
          <div className="empty-icon">💻</div>
          <h2 className="empty-title">No Coding Tests Available</h2>
          <p className="empty-text">There are no coding tests available at the moment.</p>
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
            <h1 className="instructions-title">💻 {testData?.title || 'Coding Test'}</h1>
            <p className="instructions-subtitle">{testData?.description}</p>
          </div>

          <div className="test-info-grid">
            <div className="test-info-item">
              <span className="info-icon">📝</span>
              <div className="info-details">
                <span className="info-label">Total Problems</span>
                <span className="info-value">{problems.length}</span>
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
                <span className="info-value">{testData?.totalMarks || problems.length * 10}</span>
              </div>
            </div>
          </div>

          <div className="instructions-section">
            <h3 className="section-title">📋 Instructions</h3>
            <ul className="instructions-list">
              <li>Write clean, efficient, and well-commented code</li>
              <li>You can choose from multiple programming languages</li>
              <li>Test your code logic before submitting</li>
              <li>The test will be auto-submitted when time runs out</li>
              <li>Do not switch tabs or minimize the browser</li>
              <li>Do not copy or paste code from external sources</li>
              <li>Any violation will be recorded and may result in disqualification</li>
            </ul>
          </div>

          <div className="instructions-warning">
            <span className="warning-icon">⚠️</span>
            <p className="warning-text">
              Once you start the test, the timer will begin and cannot be paused. 
              Make sure you have a stable internet connection and a quiet environment.
            </p>
          </div>

          <button 
            className="btn btn-primary btn-lg btn-start"
            onClick={startTest}
          >
            Start Coding Test
          </button>
        </div>
      </div>
    );
  }

  const currentProblem = problems[currentProblemIndex];
  const currentCode = solutions[currentProblem.id]?.[selectedLanguage] || '';
  const solvedCount = Object.values(solutions).filter(sol => 
    Object.values(sol).some(code => code.trim().length > 0)
  ).length;

  return (
    <div className="test-container test-active">
      {/* Warning Banner */}
      {showWarning && (
        <div className="warning-banner">
          ⚠️ Warning: Suspicious activity detected! This violation has been recorded.
        </div>
      )}

      {/* Test Header */}
      <div className="test-header">
        <div className="test-header-left">
          <h2 className="test-title">{testData?.title}</h2>
          <div className="test-meta">
            <span className="meta-item">
              Problem {currentProblemIndex + 1} of {problems.length}
            </span>
            <span className="meta-separator">•</span>
            <span className="meta-item">
              Attempted: {solvedCount}/{problems.length}
            </span>
          </div>
        </div>
        <div className="test-header-right">
          <Timer timeLeft={timeLeft} />
        </div>
      </div>

      {/* Coding Test Content */}
      <div className="coding-test-layout">
        {/* Problem Description Panel */}
        <div className="problem-panel">
          <div className="problem-header">
            <h3 className="problem-title">{currentProblem.title}</h3>
            <span className="problem-difficulty difficulty-{currentProblem.difficulty || 'medium'}">
              {currentProblem.difficulty || 'Medium'}
            </span>
          </div>

          <div className="problem-content">
            <div className="problem-section">
              <h4 className="section-heading">📝 Problem Description</h4>
              <p className="problem-description">{currentProblem.description}</p>
            </div>

            {currentProblem.examples && (
              <div className="problem-section">
                <h4 className="section-heading">💡 Examples</h4>
                <div className="examples-list">
                  {currentProblem.examples.map((example, idx) => (
                    <div key={idx} className="example-item">
                      <div className="example-label">Example {idx + 1}:</div>
                      <div className="example-code">
                        <div className="code-line">
                          <span className="code-label">Input:</span>
                          <code>{example.input}</code>
                        </div>
                        <div className="code-line">
                          <span className="code-label">Output:</span>
                          <code>{example.output}</code>
                        </div>
                        {example.explanation && (
                          <div className="code-line">
                            <span className="code-label">Explanation:</span>
                            <span>{example.explanation}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentProblem.constraints && (
              <div className="problem-section">
                <h4 className="section-heading">⚠️ Constraints</h4>
                <ul className="constraints-list">
                  {currentProblem.constraints.map((constraint, idx) => (
                    <li key={idx}>{constraint}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Problem Navigator */}
          <div className="problem-navigator-bottom">
            <h4 className="navigator-title">All Problems</h4>
            <div className="problem-tabs">
              {problems.map((prob, idx) => (
                <button
                  key={prob.id}
                  className={`problem-tab ${idx === currentProblemIndex ? 'active' : ''} ${
                    Object.values(solutions[prob.id] || {}).some(code => code.trim().length > 0) ? 'attempted' : ''
                  }`}
                  onClick={() => handleProblemChange(idx)}
                >
                  {idx + 1}. {prob.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Code Editor Panel */}
        <div className="editor-panel">
          {/* Language Selector */}
          <div className="editor-header">
            <div className="language-selector">
              {languages.map(lang => (
                <button
                  key={lang.id}
                  className={`language-btn ${selectedLanguage === lang.id ? 'active' : ''}`}
                  onClick={() => handleLanguageChange(lang.id)}
                >
                  <span className="lang-icon">{lang.icon}</span>
                  <span className="lang-name">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Code Editor */}
          <div className="code-editor-wrapper">
            <textarea
              className="code-editor"
              value={currentCode}
              onChange={(e) => handleCodeChange(e.target.value)}
              placeholder={`// Write your ${languages.find(l => l.id === selectedLanguage)?.name} code here...\n\n`}
              spellCheck={false}
            />
            <div className="editor-info">
              <span className="info-item">
                Lines: {currentCode.split('\n').length}
              </span>
              <span className="info-item">
                Characters: {currentCode.length}
              </span>
            </div>
          </div>

          {/* Editor Actions */}
          <div className="editor-actions">
            <button
              className="btn btn-secondary"
              onClick={() => {
                if (window.confirm('Are you sure you want to clear the code?')) {
                  handleCodeChange('');
                }
              }}
            >
              🗑️ Clear Code
            </button>
            <button
              className="btn btn-success btn-submit"
              onClick={() => handleSubmit(false)}
              disabled={isSubmitting}
            >
              {isSubmitting ? '⏳ Submitting...' : '✅ Submit Test'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingTest;
