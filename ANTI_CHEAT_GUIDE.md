# Anti-Cheat System Documentation

## Overview

A comprehensive anti-cheating solution for online tests that detects suspicious activities, displays warnings, and automatically submits tests after maximum violations.

## Features

✅ **Tab Switch Detection** - Monitors when users switch tabs  
✅ **Window Blur Detection** - Detects when window loses focus  
✅ **Copy/Paste Prevention** - Blocks copy, cut, and paste operations  
✅ **Right-Click Prevention** - Disables context menu  
✅ **Keyboard Shortcut Blocking** - Prevents F12, Ctrl+C, Ctrl+V, etc.  
✅ **Warning System** - Shows progressive warnings to users  
✅ **Auto-Submit** - Automatically submits test after max violations  
✅ **Violation Tracking** - Maintains detailed violation history  

---

## Basic Implementation

### Step 1: Import the Anti-Cheat Utilities

```javascript
import { 
  preventCheating, 
  cleanupCheatingPrevention,
  getViolationMessage 
} from '../utils/antiCheat';
```

### Step 2: Set Up Anti-Cheat in Your Test Component

```javascript
import React, { useState, useEffect } from 'react';
import { preventCheating, cleanupCheatingPrevention } from '../utils/antiCheat';

function TestPage() {
  const [violations, setViolations] = useState([]);

  useEffect(() => {
    // Enable anti-cheat protection
    const cleanup = preventCheating(
      (violationData) => {
        // Handle violation
        console.log('Violation detected:', violationData);
        
        // Store violation
        setViolations(prev => [...prev, violationData]);
        
        // Show warning
        if (violationData.shouldShowWarning) {
          alert(`Warning! ${violationData.remainingAttempts} attempts remaining`);
        }
        
        // Auto-submit if max violations reached
        if (violationData.shouldAutoSubmit) {
          handleAutoSubmit();
        }
      },
      {
        maxViolations: 3,
        warningThreshold: 1
      }
    );

    // Cleanup on unmount
    return () => {
      cleanup();
      cleanupCheatingPrevention();
    };
  }, []);

  const handleAutoSubmit = () => {
    alert('Test auto-submitted due to multiple violations!');
    // Submit test logic here
  };

  return (
    <div>
      <h1>Protected Test</h1>
      {/* Test content */}
    </div>
  );
}
```

---

## Configuration Options

```javascript
const config = {
  maxViolations: 3,              // Auto-submit after this many violations
  warningThreshold: 1,           // Show warning after this many violations
  enableFullscreen: false,       // Force fullscreen mode
  enableTextSelection: false,    // Allow text selection (true = allow)
  trackViolationHistory: true    // Track detailed violation history
};

preventCheating(callback, config);
```

### Default Configuration

| Option | Default | Description |
|--------|---------|-------------|
| `maxViolations` | 3 | Number of violations before auto-submit |
| `warningThreshold` | 1 | Violations needed to trigger warning |
| `enableFullscreen` | false | Force fullscreen mode |
| `enableTextSelection` | false | Allow text selection |
| `trackViolationHistory` | true | Track violation details |

---

## Violation Data Object

When a violation is detected, the callback receives a detailed object:

```javascript
{
  type: 'tab_switch',              // Type of violation
  totalViolations: 2,              // Total violations so far
  tabSwitchCount: 1,               // Tab switch specific count
  copyAttemptCount: 1,             // Copy attempt specific count
  timestamp: '2025-12-31T10:30:00.000Z',
  shouldAutoSubmit: false,         // Should auto-submit now?
  shouldShowWarning: true,         // Should show warning?
  remainingAttempts: 1             // Attempts before auto-submit
}
```

### Violation Types

- `tab_switch` - User switched to another tab
- `window_blur` - Window lost focus
- `copy_attempt` - User tried to copy
- `cut_attempt` - User tried to cut
- `paste_attempt` - User tried to paste
- `right_click_attempt` - User right-clicked
- `keyboard_shortcut_attempt` - User pressed blocked shortcut

---

## Complete Implementation Example

### MCQ Test with Anti-Cheat

```javascript
import React, { useState, useEffect } from 'react';
import { preventCheating, cleanupCheatingPrevention, getViolationMessage } from '../utils/antiCheat';

function MCQTest() {
  const [violations, setViolations] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [testData, setTestData] = useState(null);

  useEffect(() => {
    // Setup anti-cheat
    const cleanup = preventCheating(
      (violationData) => {
        // Log violation
        console.log('Violation:', violationData);
        
        // Update violations list
        setViolations(prev => [...prev, violationData]);
        
        // Get user-friendly message
        const message = getViolationMessage(violationData.type);
        
        // Show warning banner
        setWarningMessage(
          `⚠️ ${message}\n` +
          `Violation ${violationData.totalViolations} of ${3}.\n` +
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
  }, []);

  const handleAutoSubmit = (violationData) => {
    alert(
      '⛔ TEST AUTO-SUBMITTED\n\n' +
      'Maximum violations exceeded!\n' +
      `Total violations: ${violationData.totalViolations}\n\n` +
      'Your test has been automatically submitted.'
    );
    
    // Submit test with violation data
    submitTest({
      answers: getAnswers(),
      violations: violations,
      autoSubmitted: true,
      reason: 'max_violations_exceeded'
    });
  };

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

      {/* Violation Counter */}
      <div className="violation-counter">
        <h3>Violations: {violations.length} / 3</h3>
        <div className="violation-progress">
          <div 
            className="violation-progress-bar"
            style={{ 
              width: `${(violations.length / 3) * 100}%`,
              backgroundColor: violations.length <= 1 ? '#10b981' :
                               violations.length === 2 ? '#f59e0b' : '#ef4444'
            }}
          />
        </div>
      </div>

      {/* Test Content */}
      <div className="test-content">
        {/* Your test questions here */}
      </div>
    </div>
  );
}
```

---

## Utility Functions

### Get Violation Statistics

```javascript
import { getViolationStats } from '../utils/antiCheat';

const stats = getViolationStats();
console.log(stats);
// {
//   tabSwitchCount: 2,
//   copyAttemptCount: 1,
//   totalViolations: 3,
//   violationHistory: [...]
// }
```

### Check if Violations Exceeded

```javascript
import { hasExceededViolations } from '../utils/antiCheat';

if (hasExceededViolations(3)) {
  console.log('Max violations reached!');
  submitTest();
}
```

### Reset Violation Counters

```javascript
import { resetViolationCounters } from '../utils/antiCheat';

// Reset when starting a new test
resetViolationCounters();
```

### Get User-Friendly Violation Message

```javascript
import { getViolationMessage } from '../utils/antiCheat';

const message = getViolationMessage('tab_switch');
console.log(message);
// "Tab switching detected! Stay on the test page."
```

---

## UI Components

### Warning Banner Component

```jsx
{showWarning && (
  <div className="warning-banner violation-warning">
    <div className="warning-content">
      <span className="warning-icon">⚠️</span>
      <div className="warning-text">
        <p>{warningMessage}</p>
      </div>
    </div>
  </div>
)}
```

### Violation Progress Bar

```jsx
<div className="violation-counter">
  <h3>Violations: {violations.length} / 3</h3>
  <div className="violation-progress">
    <div 
      className="violation-progress-bar"
      style={{ 
        width: `${(violations.length / 3) * 100}%`,
        backgroundColor: violations.length <= 1 ? '#10b981' : '#ef4444'
      }}
    />
  </div>
</div>
```

### Violations List

```jsx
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
```

---

## Backend Integration

### Submit Test with Violation Data

```javascript
const submitTest = async (violations) => {
  try {
    const response = await testAPI.submitTest(testId, {
      answers: selectedAnswers,
      violations: violations.map(v => ({
        type: v.type,
        timestamp: v.timestamp,
        count: v.totalViolations
      })),
      totalViolations: violations.length,
      autoSubmitted: violations.length >= 3
    });
    
    console.log('Test submitted:', response.data);
  } catch (error) {
    console.error('Submit failed:', error);
  }
};
```

### Expected Backend Schema

```javascript
{
  testId: "test_123",
  studentId: "student_456",
  answers: [...],
  violations: [
    {
      type: "tab_switch",
      timestamp: "2025-12-31T10:30:00.000Z",
      count: 1
    }
  ],
  totalViolations: 3,
  autoSubmitted: true,
  submittedAt: "2025-12-31T10:35:00.000Z"
}
```

---

## Best Practices

### 1. Always Cleanup on Unmount

```javascript
useEffect(() => {
  const cleanup = preventCheating(callback, config);
  
  return () => {
    cleanup();
    cleanupCheatingPrevention();
  };
}, []);
```

### 2. Provide Clear User Instructions

Show users what actions are monitored before the test starts.

### 3. Save Violations to Backend

Store violation data for audit purposes.

### 4. Show Progressive Warnings

Give users clear feedback about their violation status.

### 5. Test Thoroughly

Test the anti-cheat system across different browsers and devices.

---

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Tab Detection | ✅ | ✅ | ✅ | ✅ |
| Window Blur | ✅ | ✅ | ✅ | ✅ |
| Copy Prevention | ✅ | ✅ | ✅ | ✅ |
| Keyboard Shortcuts | ✅ | ✅ | ✅ | ✅ |
| Fullscreen API | ✅ | ✅ | ⚠️ | ✅ |

⚠️ Safari has some limitations with fullscreen API

---

## Troubleshooting

### Issue: False positives on mobile

**Solution:** Adjust `warningThreshold` and `maxViolations` for mobile users.

### Issue: Legitimate tab switches (checking email for OTP)

**Solution:** Provide a "pause test" option or higher violation threshold.

### Issue: Users accidentally triggering violations

**Solution:** Show clear instructions and increase `maxViolations` to 5.

---

## Example: See It In Action

Check the example component:  
`/frontend/src/components/AntiCheatExample.jsx`

This demonstrates all features including warnings and auto-submit.
