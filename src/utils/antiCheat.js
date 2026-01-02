/**
 * Anti-Cheat Utility Functions
 * Prevents common cheating methods during online tests
 * Features:
 * - Tab switch detection
 * - Window blur detection
 * - Copy/paste/cut prevention
 * - Right-click prevention
 * - Keyboard shortcut blocking
 * - Warning system with configurable thresholds
 * - Auto-submit after maximum violations
 */

// Violation tracking
let tabSwitchCount = 0;
let copyAttemptCount = 0;
let totalViolations = 0;
let violationHistory = [];

// Configuration
const DEFAULT_CONFIG = {
  maxViolations: 3,              // Auto-submit after this many violations
  warningThreshold: 1,           // Show warning after this many violations
  enableFullscreen: false,       // Enable fullscreen mode
  enableTextSelection: false,    // Allow text selection
  trackViolationHistory: true,   // Track detailed violation history
};

/**
 * Record a violation
 */
const recordViolation = (type, callback, config) => {
  totalViolations++;
  
  // Track specific violation types
  if (type === 'tab_switch' || type === 'window_blur') {
    tabSwitchCount++;
  } else if (type.includes('copy') || type.includes('paste')) {
    copyAttemptCount++;
  }

  // Add to violation history
  if (config.trackViolationHistory) {
    violationHistory.push({
      type,
      timestamp: new Date().toISOString(),
      count: totalViolations
    });
  }

  // Create violation data object
  const violationData = {
    type,
    totalViolations,
    tabSwitchCount,
    copyAttemptCount,
    timestamp: new Date().toISOString(),
    shouldAutoSubmit: totalViolations >= config.maxViolations,
    shouldShowWarning: totalViolations >= config.warningThreshold,
    remainingAttempts: Math.max(0, config.maxViolations - totalViolations)
  };

  // Invoke callback with violation data
  if (callback && typeof callback === 'function') {
    callback(violationData);
  }

  return violationData;
};

/**
 * Prevent copy, paste, and cut operations
 */
const preventCopyPaste = (callback, config) => {
  const handler = (e) => {
    e.preventDefault();
    const violationType = e.type === 'copy' ? 'copy_attempt' : 
                         e.type === 'cut' ? 'cut_attempt' : 'paste_attempt';
    recordViolation(violationType, callback, config);
    return false;
  };

  document.addEventListener('copy', handler);
  document.addEventListener('cut', handler);
  document.addEventListener('paste', handler);

  // Prevent right-click context menu
  const contextMenuHandler = (e) => {
    e.preventDefault();
    recordViolation('right_click_attempt', callback, config);
    return false;
  };
  document.addEventListener('contextmenu', contextMenuHandler);

  return () => {
    document.removeEventListener('copy', handler);
    document.removeEventListener('cut', handler);
    document.removeEventListener('paste', handler);
    document.removeEventListener('contextmenu', contextMenuHandler);
  };
};

/**
 * Detect tab switching and window blur
 */
const detectTabSwitch = (callback, config) => {
  const visibilityHandler = () => {
    if (document.hidden) {
      recordViolation('tab_switch', callback, config);
    }
  };

  const blurHandler = () => {
    recordViolation('window_blur', callback, config);
  };

  document.addEventListener('visibilitychange', visibilityHandler);
  window.addEventListener('blur', blurHandler);

  return () => {
    document.removeEventListener('visibilitychange', visibilityHandler);
    window.removeEventListener('blur', blurHandler);
  };
};

/**
 * Prevent keyboard shortcuts (Ctrl+C, Ctrl+V, Ctrl+X, etc.)
 */
const preventKeyboardShortcuts = (callback, config) => {
  const handler = (e) => {
    // Prevent Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+A, Ctrl+P, Ctrl+S, Ctrl+U, F12
    if (
      (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'x' || 
       e.key === 'a' || e.key === 'p' || e.key === 's' || e.key === 'u')) ||
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C'))
    ) {
      e.preventDefault();
      recordViolation('keyboard_shortcut_attempt', callback, config);
      return false;
    }
  };

  document.addEventListener('keydown', handler);

  return () => {
    document.removeEventListener('keydown', handler);
  };
};

/**
 * Disable text selection
 */
const disableTextSelection = () => {
  document.body.style.userSelect = 'none';
  document.body.style.webkitUserSelect = 'none';
  document.body.style.mozUserSelect = 'none';
  document.body.style.msUserSelect = 'none';

  return () => {
    document.body.style.userSelect = '';
    document.body.style.webkitUserSelect = '';
    document.body.style.mozUserSelect = '';
    document.body.style.msUserSelect = '';
  };
};

/**
 * Request fullscreen mode (optional, can be intrusive)
 */
const requestFullscreen = () => {
  const elem = document.documentElement;
  
  if (elem.requestFullscreen) {
    elem.requestFullscreen().catch(err => {
      console.log('Fullscreen request failed:', err);
    });
  } else if (elem.webkitRequestFullscreen) {
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) {
    elem.msRequestFullscreen();
  }
};

/**
 * Exit fullscreen mode
 */
const exitFullscreen = () => {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) {
    document.msExitFullscreen();
  }
};

/**
 * Main function to enable all anti-cheat measures
 * @param {Function} callback - Called when a violation is detected with violation data
 * @param {Object} options - Configuration options
 * @returns {Function} cleanup function
 * 
 * @example
 * const cleanup = preventCheating((violationData) => {
 *   console.log('Violation detected:', violationData);
 *   
 *   if (violationData.shouldShowWarning) {
 *     alert(`Warning! ${violationData.remainingAttempts} attempts remaining`);
 *   }
 *   
 *   if (violationData.shouldAutoSubmit) {
 *     submitTest();
 *   }
 * }, { maxViolations: 3, warningThreshold: 1 });
 */
export const preventCheating = (callback, options = {}) => {
  // Merge options with defaults
  const config = { ...DEFAULT_CONFIG, ...options };
  
  const cleanupFunctions = [];

  // Enable all prevention measures with config
  cleanupFunctions.push(preventCopyPaste(callback, config));
  cleanupFunctions.push(detectTabSwitch(callback, config));
  cleanupFunctions.push(preventKeyboardShortcuts(callback, config));
  
  // Conditionally enable text selection prevention
  if (!config.enableTextSelection) {
    cleanupFunctions.push(disableTextSelection());
  }

  // Optionally enable fullscreen
  if (config.enableFullscreen) {
    requestFullscreen();
  }

  // Return cleanup function
  return () => {
    cleanupFunctions.forEach(cleanup => cleanup());
  };
};

/**
 * Cleanup function to restore normal behavior
 */
export const cleanupCheatingPrevention = () => {
  // Reset counters
  tabSwitchCount = 0;
  copyAttemptCount = 0;
  totalViolations = 0;
  violationHistory = [];

  // Exit fullscreen if active
  if (document.fullscreenElement) {
    exitFullscreen();
  }
};

/**
 * Get violation statistics
 */
export const getViolationStats = () => {
  return {
    tabSwitchCount,
    copyAttemptCount,
    totalViolations,
    violationHistory: [...violationHistory]
  };
};

/**
 * Reset violation counters
 */
export const resetViolationCounters = () => {
  tabSwitchCount = 0;
  copyAttemptCount = 0;
  totalViolations = 0;
  violationHistory = [];
};

/**
 * Check if violations exceed threshold
 */
export const hasExceededViolations = (maxViolations = 3) => {
  return totalViolations >= maxViolations;
};

/**
 * Get formatted violation message
 */
export const getViolationMessage = (violationType) => {
  const messages = {
    'tab_switch': 'Tab switching detected! Stay on the test page.',
    'window_blur': 'Window focus lost! Keep the test window active.',
    'copy_attempt': 'Copy action blocked! No copying allowed during the test.',
    'cut_attempt': 'Cut action blocked! No cutting allowed during the test.',
    'paste_attempt': 'Paste action blocked! No pasting allowed during the test.',
    'right_click_attempt': 'Right-click disabled during the test.',
    'keyboard_shortcut_attempt': 'Keyboard shortcut blocked!'
  };
  
  return messages[violationType] || 'Suspicious activity detected!';
};

export default {
  preventCheating,
  cleanupCheatingPrevention,
  getViolationStats,
  resetViolationCounters,
  hasExceededViolations,
  getViolationMessage
};
