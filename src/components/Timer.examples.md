# Timer Component Usage Examples

## Basic Usage

### Example 1: Simple Timer with Auto-Submit
```jsx
import Timer from './components/Timer';

function TestPage() {
  const handleAutoSubmit = () => {
    console.log('Time is up! Auto-submitting...');
    // Submit test logic here
  };

  return (
    <div>
      <Timer 
        durationInMinutes={30} 
        onTimeEnd={handleAutoSubmit}
      />
    </div>
  );
}
```

### Example 2: Timer with Tick Callback
```jsx
import Timer from './components/Timer';

function TestPage() {
  const handleTimeEnd = () => {
    alert('Time is up!');
    submitTest();
  };

  const handleTick = (secondsLeft) => {
    // Log every minute
    if (secondsLeft % 60 === 0) {
      console.log(`${secondsLeft / 60} minutes remaining`);
    }
    
    // Save progress every 5 minutes
    if (secondsLeft % 300 === 0) {
      saveProgress();
    }
  };

  return (
    <Timer 
      durationInMinutes={45} 
      onTimeEnd={handleTimeEnd}
      onTick={handleTick}
    />
  );
}
```

### Example 3: Timer Without Icon
```jsx
import Timer from './components/Timer';

function CompactTimer() {
  return (
    <Timer 
      durationInMinutes={15} 
      onTimeEnd={() => console.log('Done!')}
      showIcon={false}
    />
  );
}
```

### Example 4: Timer with Manual Start
```jsx
import Timer from './components/Timer';

function TestPage() {
  const handleStartTest = () => {
    // Timer will start when autoStart is true
    setTestStarted(true);
  };

  return (
    <div>
      {!testStarted ? (
        <button onClick={handleStartTest}>Start Test</button>
      ) : (
        <Timer 
          durationInMinutes={60} 
          onTimeEnd={submitTest}
          autoStart={true}
        />
      )}
    </div>
  );
}
```

## Advanced Usage

### Example 5: Multiple Timers
```jsx
import Timer from './components/Timer';

function MultiSectionTest() {
  return (
    <div>
      <h3>Section 1: MCQ (30 minutes)</h3>
      <Timer 
        durationInMinutes={30} 
        onTimeEnd={() => goToSection2()}
      />
      
      <h3>Section 2: Coding (45 minutes)</h3>
      <Timer 
        durationInMinutes={45} 
        onTimeEnd={() => submitTest()}
      />
    </div>
  );
}
```

### Example 6: Timer with Warning Notifications
```jsx
import { useState } from 'react';
import Timer from './components/Timer';

function TestPage() {
  const [warnings, setWarnings] = useState([]);

  const handleTick = (secondsLeft) => {
    // Show warnings at specific times
    if (secondsLeft === 300 && !warnings.includes('5min')) {
      alert('5 minutes remaining!');
      setWarnings([...warnings, '5min']);
    }
    if (secondsLeft === 60 && !warnings.includes('1min')) {
      alert('1 minute remaining!');
      setWarnings([...warnings, '1min']);
    }
  };

  return (
    <Timer 
      durationInMinutes={30} 
      onTimeEnd={submitTest}
      onTick={handleTick}
    />
  );
}
```

## Integration with Existing Pages

### Update MCQTest.jsx
```jsx
// Replace the manual timer logic with:
<Timer 
  durationInMinutes={testData.duration} 
  onTimeEnd={handleSubmit}
  onTick={(timeLeft) => {
    // Optional: save progress periodically
    if (timeLeft % 300 === 0) {
      saveProgress();
    }
  }}
/>
```

### Update CodingTest.jsx
```jsx
// Replace the manual timer logic with:
<Timer 
  durationInMinutes={testData.duration} 
  onTimeEnd={handleSubmit}
  onTick={(timeLeft) => {
    // Auto-save code every 2 minutes
    if (timeLeft % 120 === 0) {
      autoSaveCode();
    }
  }}
/>
```

## Props Reference

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `durationInMinutes` | number | Yes | - | Total duration for the timer in minutes |
| `onTimeEnd` | function | Yes | - | Callback triggered when timer reaches 0 |
| `autoStart` | boolean | No | true | Whether to start timer automatically |
| `onTick` | function | No | - | Callback triggered every second with remaining time |
| `showIcon` | boolean | No | true | Whether to show the timer icon |

## Timer States

The timer automatically changes appearance based on remaining time:

- **Normal** (> 5 minutes): Blue theme, steady display
- **Warning** (≤ 5 minutes): Orange theme, gentle pulse animation
- **Critical** (≤ 1 minute): Red theme, urgent pulse animation with shadow
- **Ended** (0 seconds): Gray theme, displays "Time's up!" message

## Notes

- Timer automatically cleans up intervals on component unmount
- The `onTimeEnd` callback is only called once when time reaches 0
- Timer persists across re-renders using internal state
- All time calculations are done in seconds for accuracy
- Leading zeros are automatically added for consistent display
