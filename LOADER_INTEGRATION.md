# Integrating Loader Component - Step-by-Step Examples

## 🎯 How to Add Loader to Your Existing Pages

### 1. Add Loader to Dashboard

**Before:**
```jsx
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboardData().then(setData);
  }, []);

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="dashboard-content">
        {/* Dashboard content */}
      </div>
    </>
  );
}
```

**After:**
```jsx
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';  // ✅ Add this

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);  // ✅ Add loading state

  useEffect(() => {
    setLoading(true);  // ✅ Start loading
    fetchDashboardData()
      .then(setData)
      .finally(() => setLoading(false));  // ✅ Stop loading
  }, []);

  // ✅ Show loader while loading
  if (loading) {
    return <Loader fullScreen type="pulse" message="Loading dashboard..." />;
  }

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="dashboard-content">
        {/* Dashboard content */}
      </div>
    </>
  );
}
```

---

### 2. Add Loader to AdminDashboard

**Update AdminDashboard.jsx:**
```jsx
// Already imported, but verify:
import Loader from '../components/Loader';

// In the component, it's already using Loader!
// But you can enhance specific sections:

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [testScores, setTestScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Existing fetchDashboardData function already handles loading

  // Enhance with section-specific loading
  if (loading && !dashboardData) {
    return (
      <>
        <Navbar />
        <Sidebar />
        <Loader fullScreen type="bars" message="Loading admin dashboard..." />
      </>
    );
  }

  // Rest of component...
};
```

---

### 3. Add Loader to MCQTest

**Update MCQTest.jsx:**
```jsx
import { useState, useEffect } from 'react';
import Loader from '../components/Loader';  // ✅ Add this

function MCQTest() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);  // ✅ Add loading state
  const [submitting, setSubmitting] = useState(false);  // ✅ For submit button

  useEffect(() => {
    setLoading(true);
    fetchQuestions()
      .then(setQuestions)
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async () => {
    setSubmitting(true);  // ✅ Start submitting
    try {
      await submitTest(answers);
      navigate('/result');
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);  // ✅ Stop submitting
    }
  };

  // ✅ Show loader while loading questions
  if (loading) {
    return <Loader fullScreen type="spinner" message="Loading test questions..." />;
  }

  return (
    <div className="test-container">
      {/* Questions */}
      
      <button 
        onClick={handleSubmit} 
        disabled={submitting}
        className="submit-btn"
      >
        {submitting ? (
          <Loader inline size="small" message="Submitting test..." />
        ) : (
          'Submit Test'
        )}
      </button>
    </div>
  );
}
```

---

### 4. Add Loader to Result Page

**Update Result.jsx:**
```jsx
import { useState, useEffect } from 'react';
import Loader from '../components/Loader';  // ✅ Add this

function Result() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);  // ✅ Add loading state
  const { resultId } = useParams();

  useEffect(() => {
    setLoading(true);
    studentAPI.getTestResult(resultId)
      .then(response => setResult(response.data))
      .finally(() => setLoading(false));
  }, [resultId]);

  // ✅ Show loader while loading results
  if (loading) {
    return (
      <>
        <Navbar />
        <Sidebar />
        <Loader fullScreen type="pulse" message="Loading your results..." />
      </>
    );
  }

  // Rest of component with results display...
}
```

---

### 5. Add Loader to Login Form

**Create/Update Login.jsx:**
```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);  // ✅ Add loading state
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);  // ✅ Start loading
    
    try {
      await authAPI.login(credentials);
      navigate('/dashboard');
    } catch (error) {
      alert('Login failed: ' + error.message);
    } finally {
      setLoading(false);  // ✅ Stop loading
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        
        <input
          type="email"
          placeholder="Email"
          value={credentials.email}
          onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
        />
        
        <input
          type="password"
          placeholder="Password"
          value={credentials.password}
          onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
        />
        
        <button type="submit" disabled={loading}>
          {loading ? (
            <Loader inline size="small" message="Logging in..." type="dots" />
          ) : (
            'Login'
          )}
        </button>
      </form>
    </div>
  );
}
```

---

### 6. Add Loader to Data Tables

**For any table component:**
```jsx
import { useState, useEffect } from 'react';
import Loader from '../components/Loader';

function DataTable({ apiEndpoint }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);  // ✅ Initial load
  const [refreshing, setRefreshing] = useState(false);  // ✅ Refresh action

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await api.get(apiEndpoint);
      setData(response.data);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  return (
    <div className="table-container">
      <div className="table-header">
        <h3>Data Table</h3>
        <button onClick={handleRefresh} disabled={refreshing}>
          {refreshing ? (
            <Loader inline size="small" message="Refreshing..." />
          ) : (
            '🔄 Refresh'
          )}
        </button>
      </div>

      {loading ? (
        <Loader type="bars" message="Loading table data..." />
      ) : (
        <table>
          {/* Table content */}
        </table>
      )}
    </div>
  );
}
```

---

### 7. Add Loader to File Upload

**File upload component:**
```jsx
import { useState } from 'react';
import Loader from '../components/Loader';

function FileUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileUpload = async (file) => {
    setUploading(true);
    setProgress(0);

    try {
      // Simulate upload progress
      const formData = new FormData();
      formData.append('file', file);

      await api.post('/upload', formData, {
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setProgress(percent);
        }
      });

      alert('Upload successful!');
    } catch (error) {
      alert('Upload failed: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <input
        type="file"
        onChange={(e) => handleFileUpload(e.target.files[0])}
        disabled={uploading}
      />

      {uploading && (
        <Loader 
          type="bars" 
          message={`Uploading... ${progress}%`}
          color="#3b82f6"
        />
      )}
    </div>
  );
}
```

---

### 8. Global Loading with Context

**Create LoadingContext.jsx:**
```jsx
import { createContext, useContext, useState } from 'react';
import Loader from '../components/Loader';

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Loading...');
  const [type, setType] = useState('spinner');

  const showLoading = (msg = 'Loading...', loaderType = 'spinner') => {
    setMessage(msg);
    setType(loaderType);
    setLoading(true);
  };

  const hideLoading = () => {
    setLoading(false);
  };

  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading, loading }}>
      {loading && <Loader fullScreen type={type} message={message} />}
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider');
  }
  return context;
};
```

**In App.jsx:**
```jsx
import { LoadingProvider } from './context/LoadingContext';

function App() {
  return (
    <LoadingProvider>
      <Router>
        {/* Your routes */}
      </Router>
    </LoadingProvider>
  );
}
```

**Use in any component:**
```jsx
import { useLoading } from '../context/LoadingContext';

function MyComponent() {
  const { showLoading, hideLoading } = useLoading();

  const fetchData = async () => {
    showLoading('Fetching data...', 'pulse');
    try {
      await api.getData();
    } finally {
      hideLoading();
    }
  };

  return <button onClick={fetchData}>Load Data</button>;
}
```

---

## 🎨 Common Loading Patterns

### Pattern 1: API Call Loading
```jsx
const [loading, setLoading] = useState(false);

const callAPI = async () => {
  setLoading(true);
  try {
    const data = await api.call();
    return data;
  } finally {
    setLoading(false);
  }
};
```

### Pattern 2: Initial Page Load
```jsx
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchInitialData().finally(() => setLoading(false));
}, []);

if (loading) return <Loader fullScreen />;
```

### Pattern 3: Multiple Loading States
```jsx
const [loadingUsers, setLoadingUsers] = useState(true);
const [loadingPosts, setLoadingPosts] = useState(true);

const allLoaded = !loadingUsers && !loadingPosts;

if (!allLoaded) return <Loader fullScreen />;
```

### Pattern 4: Debounced Loading
```jsx
const [showLoader, setShowLoader] = useState(false);

useEffect(() => {
  if (loading) {
    const timer = setTimeout(() => setShowLoader(true), 300);
    return () => clearTimeout(timer);
  } else {
    setShowLoader(false);
  }
}, [loading]);

{showLoader && <Loader />}
```

---

## ✅ Best Practices

1. **Use fullScreen for page-level loading**
   ```jsx
   <Loader fullScreen message="Loading page..." />
   ```

2. **Use inline for button actions**
   ```jsx
   <Loader inline size="small" message="Saving..." />
   ```

3. **Match loader type to action**
   - `spinner` - General loading
   - `dots` - Quick operations
   - `pulse` - Background tasks
   - `bars` - Data processing

4. **Always clean up loading state**
   ```jsx
   try {
     setLoading(true);
     await api.call();
   } finally {
     setLoading(false);  // Always cleanup
   }
   ```

5. **Use meaningful messages**
   ```jsx
   <Loader message="Loading dashboard..." />  // ✅ Good
   <Loader message="Loading..." />            // ⚠️ Generic
   ```

---

## 🚀 Quick Integration Checklist

- [ ] Import Loader component
- [ ] Add loading state: `const [loading, setLoading] = useState(true)`
- [ ] Set loading before API call: `setLoading(true)`
- [ ] Clear loading after API call: `setLoading(false)` in `finally` block
- [ ] Show loader conditionally: `{loading && <Loader />}`
- [ ] Choose appropriate type and size
- [ ] Add descriptive message

---

**That's it! Your pages now have beautiful loading indicators! 🎉**
