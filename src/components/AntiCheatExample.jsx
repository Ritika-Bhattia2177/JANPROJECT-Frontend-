import React, { useState, useEffect } from 'react';
import { preventCheating, cleanupCheatingPrevention, getViolationMessage } from '../utils/antiCheat';
import '../styles/Test.css';

/**
 * Example component demonstrating anti-cheat implementation
 * with warnings and auto-submit functionality
 */
const AntiCheatExample = () => {
  const [violations, setViolations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [testSubmitted, setTestSubmitted] = useState(false);

  useEffect(() => {
    // Configure anti-cheat with custom settings
    const cleanup = preventCheating(
      (violationData) => {
        console.log('Violation detected:', violationData);

        // Add violation to list
        setViolations(prev => [...prev, violationData]);

        // Show warning message
        const message = getViolationMessage(violationData.type);
        setWarningMessage(
          `⚠️ ${message}\n\nViolation ${violationData.totalViolations} of ${3}. ` +
          `${violationData.remainingAttempts} attempt(s) remaining.`
        );
        setShowWarning(true);

        // Auto-hide warning after 5 seconds
        setTimeout(() => setShowWarning(false), 5000);

        // Auto-submit if max violations reached
        if (violationData.shouldAutoSubmit) {
          handleAutoSubmit(violationData);
        }
      },
      {
        maxViolations: 3,           // Auto-submit after 3 violations
        warningThreshold: 1,        // Show warning after 1st violation
        enableFullscreen: false,    // Don't force fullscreen
        enableTextSelection: false, // Disable text selection
        trackViolationHistory: true // Track all violations
      }
    );

    // Cleanup on unmount
    return () => {
      cleanup();
      cleanupCheatingPrevention();
    };
  }, []);

  const handleAutoSubmit = (violationData) => {
    console.log('Auto-submitting test due to violations:', violationData);
    
    // Show final warning
    alert(
      '⛔ TEST AUTO-SUBMITTED\n\n' +
      'Maximum violations exceeded!\n' +
      `Total violations: ${violationData.totalViolations}\n\n` +
      'Your test has been automatically submitted.'
    );

    // Submit test (replace with actual submit logic)
    setTestSubmitted(true);
    
    // In a real app, you would call your submit API here:
    // submitTest({ violations: violationData });
  };

  const handleManualSubmit = () => {
    if (window.confirm('Are you sure you want to submit the test?')) {
      setTestSubmitted(true);
      // Call your submit API here
    }
  };

  if (testSubmitted) {
    return (
      <div className="test-container">
        <div className="test-submitted">
          <h2>✓ Test Submitted</h2>
          <p>Your test has been submitted successfully.</p>
          <div className="violation-summary">
            <h3>Violation Summary</h3>
            <p>Total Violations: {violations.length}</p>
            <ul>
              {violations.map((v, index) => (
                <li key={index}>
                  {v.type.replace(/_/g, ' ').toUpperCase()} - {new Date(v.timestamp).toLocaleTimeString()}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="test-container">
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

      {/* Test Header */}
      <div className="test-header">
        <h1>Anti-Cheat Protected Test</h1>
        <p>This test is protected by anti-cheating measures:</p>
        <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
          <li>✓ Tab switching is monitored</li>
          <li>✓ Window blur is detected</li>
          <li>✓ Copy/paste operations are blocked</li>
          <li>✓ Right-click is disabled</li>
          <li>✓ Keyboard shortcuts are prevented</li>
        </ul>
      </div>

      {/* Violation Counter */}
      <div className="violation-counter">
        <h3>Violations: {violations.length} / 3</h3>
        <div className="violation-progress">
          <div 
            className="violation-progress-bar"
            style={{ 
              width: `${(violations.length / 3) * 100}%`,
              backgroundColor: violations.length === 0 ? '#10b981' :
                               violations.length === 1 ? '#f59e0b' :
                               violations.length === 2 ? '#f97316' : '#ef4444'
            }}
          />
        </div>
        {violations.length >= 3 && (
          <p style={{ color: '#ef4444', fontWeight: 'bold', marginTop: '0.5rem' }}>
            ⛔ Maximum violations reached! Test will auto-submit.
          </p>
        )}
      </div>

      {/* Test Content */}
      <div className="test-content">
        <h2>Sample Question</h2>
        <p>What is the capital of France?</p>
        <div className="options">
          <label>
            <input type="radio" name="q1" value="paris" />
            Paris
          </label>
          <label>
            <input type="radio" name="q1" value="london" />
            London
          </label>
          <label>
            <input type="radio" name="q1" value="berlin" />
            Berlin
          </label>
          <label>
            <input type="radio" name="q1" value="madrid" />
            Madrid
          </label>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3>Try these to trigger violations:</h3>
          <ul style={{ textAlign: 'left', color: '#6b7280' }}>
            <li>Switch to another tab (Alt+Tab or Cmd+Tab)</li>
            <li>Click outside the browser window</li>
            <li>Try to copy this text (Ctrl+C or Cmd+C)</li>
            <li>Right-click anywhere</li>
            <li>Press F12 or Ctrl+Shift+I</li>
          </ul>
        </div>
      </div>

      {/* Recent Violations List */}
      {violations.length > 0 && (
        <div className="violations-list">
          <h3>Recent Violations</h3>
          {violations.slice(-5).reverse().map((v, index) => (
            <div key={index} className="violation-item">
              <span className="violation-type">
                {v.type.replace(/_/g, ' ').toUpperCase()}
              </span>
              <span className="violation-time">
                {new Date(v.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Submit Button */}
      <div className="test-actions">
        <button 
          className="btn btn-primary"
          onClick={handleManualSubmit}
          disabled={violations.length >= 3}
        >
          Submit Test
        </button>
      </div>
    </div>
  );
};

export default AntiCheatExample;
