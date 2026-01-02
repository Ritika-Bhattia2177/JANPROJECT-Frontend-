import React, { useState, useEffect, useRef } from 'react';
import '../styles/Timer.css';

/**
 * Reusable Timer Component
 * 
 * @param {number} durationInMinutes - Total duration for the timer in minutes
 * @param {function} onTimeEnd - Callback function triggered when timer reaches 0
 * @param {boolean} autoStart - Whether to start timer automatically (default: true)
 * @param {function} onTick - Optional callback triggered every second with remaining time
 * @param {boolean} showIcon - Whether to show the timer icon (default: true)
 * 
 * @example
 * <Timer 
 *   durationInMinutes={30} 
 *   onTimeEnd={handleAutoSubmit}
 *   onTick={(timeLeft) => console.log(`${timeLeft} seconds remaining`)}
 * />
 */
const Timer = ({ 
  durationInMinutes, 
  onTimeEnd, 
  autoStart = true, 
  onTick,
  showIcon = true 
}) => {
  // Calculate total seconds from minutes
  const totalSeconds = durationInMinutes * 60;
  
  // State for remaining time in seconds
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [hasEnded, setHasEnded] = useState(false);
  
  // Ref to track if onTimeEnd has been called
  const timeEndCalledRef = useRef(false);
  const intervalRef = useRef(null);

  // Start the timer
  const startTimer = () => {
    if (!hasEnded) {
      setIsRunning(true);
    }
  };

  // Pause the timer
  const pauseTimer = () => {
    setIsRunning(false);
  };

  // Reset the timer to initial duration
  const resetTimer = () => {
    setTimeLeft(totalSeconds);
    setHasEnded(false);
    timeEndCalledRef.current = false;
    setIsRunning(autoStart);
  };

  // Main timer countdown effect
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          const newTime = prevTime - 1;
          
          // Call onTick callback if provided
          if (onTick && typeof onTick === 'function') {
            onTick(newTime);
          }
          
          return newTime;
        });
      }, 1000);
    } else {
      // Clear interval when paused or time is up
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, onTick]);

  // Handle time end
  useEffect(() => {
    if (timeLeft === 0 && !timeEndCalledRef.current) {
      setIsRunning(false);
      setHasEnded(true);
      timeEndCalledRef.current = true;
      
      // Trigger auto-submit callback
      if (onTimeEnd && typeof onTimeEnd === 'function') {
        onTimeEnd();
      }
    }
  }, [timeLeft, onTimeEnd]);

  // Convert seconds to hours, minutes, seconds
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  // Format with leading zeros
  const formatTime = (value) => {
    return value.toString().padStart(2, '0');
  };

  // Determine timer status for styling
  const getTimerClass = () => {
    if (timeLeft === 0) return 'timer-ended';
    if (timeLeft <= 60) return 'timer-critical'; // Last 1 minute
    if (timeLeft <= 300) return 'timer-warning'; // Last 5 minutes
    return 'timer-normal';
  };

  // Calculate percentage for progress (if needed for styling)
  const progressPercentage = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  return (
    <div 
      className={`timer ${getTimerClass()}`}
      data-progress={progressPercentage.toFixed(0)}
    >
      {showIcon && <div className="timer-icon">⏱️</div>}
      <div className="timer-display">
        {hours > 0 && (
          <>
            <span className="time-unit">
              <span className="time-value">{formatTime(hours)}</span>
              <span className="time-label">h</span>
            </span>
            <span className="time-separator">:</span>
          </>
        )}
        <span className="time-unit">
          <span className="time-value">{formatTime(minutes)}</span>
          <span className="time-label">m</span>
        </span>
        <span className="time-separator">:</span>
        <span className="time-unit">
          <span className="time-value">{formatTime(seconds)}</span>
          <span className="time-label">s</span>
        </span>
      </div>
      
      {/* Display status message when time ends */}
      {hasEnded && (
        <div className="timer-status">Time's up!</div>
      )}
    </div>
  );
};

// Export timer control methods for external use if needed
export const useTimerControls = (timerRef) => {
  return {
    start: () => timerRef.current?.startTimer(),
    pause: () => timerRef.current?.pauseTimer(),
    reset: () => timerRef.current?.resetTimer(),
  };
};

export default Timer;
