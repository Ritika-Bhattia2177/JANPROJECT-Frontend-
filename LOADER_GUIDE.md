# Loading Spinner Component - Complete Guide

## Overview

A highly customizable, reusable loading spinner component with multiple animation styles, sizes, and configurations.

---

## Features

✅ **4 Animation Styles** - Spinner, Dots, Pulse, Bars  
✅ **3 Size Options** - Small, Medium, Large  
✅ **Fullscreen Overlay** - Block entire screen during loading  
✅ **Inline Display** - Embed in buttons, forms, etc.  
✅ **Custom Colors** - Match your brand colors  
✅ **Custom Messages** - Show context-specific loading text  
✅ **Dark Mode Support** - Automatic theme adaptation  
✅ **Accessibility** - Reduced motion support  
✅ **Responsive** - Works on all screen sizes  

---

## Usage Examples

### Basic Usage

```jsx
import Loader from './components/Loader';

function App() {
  return <Loader />;
}
```

### Different Sizes

```jsx
// Small spinner
<Loader size="small" />

// Medium spinner (default)
<Loader size="medium" />

// Large spinner
<Loader size="large" />
```

### Different Types

```jsx
// Circular spinner (default)
<Loader type="spinner" />

// Bouncing dots
<Loader type="dots" />

// Pulsing rings
<Loader type="pulse" />

// Animated bars
<Loader type="bars" />
```

### Custom Messages

```jsx
<Loader message="Loading data..." />
<Loader message="Please wait..." />
<Loader message="Processing your request..." />
<Loader message="Fetching results..." />

// No message
<Loader message="" />
```

### Fullscreen Overlay

```jsx
// Blocks entire screen
<Loader fullScreen message="Loading..." />

// Perfect for page transitions
{isLoading && <Loader fullScreen type="pulse" message="Loading dashboard..." />}
```

### Inline Loading

```jsx
// In buttons
<button disabled>
  <Loader inline size="small" message="Saving..." />
</button>

// In cards
<div className="card">
  <Loader inline type="dots" size="small" message="Loading content..." />
</div>

// In forms
<div className="form-group">
  <Loader inline size="small" message="Validating..." />
</div>
```

### Custom Colors

```jsx
// Brand color
<Loader color="#ff6b6b" />

// Success color
<Loader color="#10b981" type="dots" />

// Warning color
<Loader color="#f59e0b" type="bars" />

// Info color
<Loader color="#3b82f6" type="pulse" />
```

---

## Real-World Examples

### 1. Page Loading

```jsx
import { useState, useEffect } from 'react';
import Loader from './components/Loader';

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboardData()
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Loader fullScreen type="pulse" message="Loading dashboard..." />;
  }

  return (
    <div className="dashboard">
      {/* Dashboard content */}
    </div>
  );
}
```

### 2. API Call Loading

```jsx
import { useState } from 'react';
import Loader from './components/Loader';

function DataTable() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await api.getData();
      setData(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="table-container">
      <button onClick={fetchData}>Refresh Data</button>
      
      {loading ? (
        <Loader type="bars" message="Fetching latest data..." />
      ) : (
        <table>
          {/* Table content */}
        </table>
      )}
    </div>
  );
}
```

### 3. Form Submission

```jsx
import { useState } from 'react';
import Loader from './components/Loader';

function LoginForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await api.login(credentials);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      
      <button type="submit" disabled={loading}>
        {loading ? (
          <Loader inline size="small" message="Logging in..." type="dots" />
        ) : (
          'Login'
        )}
      </button>
    </form>
  );
}
```

### 4. Button Loading States

```jsx
import { useState } from 'react';
import Loader from './components/Loader';

function ActionButtons() {
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await api.save(data);
    setSaving(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await api.delete(id);
    setDeleting(false);
  };

  return (
    <div className="button-group">
      <button onClick={handleSave} disabled={saving}>
        {saving ? (
          <Loader inline size="small" message="Saving..." />
        ) : (
          '💾 Save'
        )}
      </button>

      <button onClick={handleDelete} disabled={deleting} className="danger">
        {deleting ? (
          <Loader inline size="small" message="Deleting..." color="#ef4444" />
        ) : (
          '🗑️ Delete'
        )}
      </button>
    </div>
  );
}
```

### 5. Lazy Loading Content

```jsx
import { Suspense, lazy } from 'react';
import Loader from './components/Loader';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Loader type="pulse" message="Loading component..." />}>
      <HeavyComponent />
    </Suspense>
  );
}
```

### 6. Multiple Loading States

```jsx
import { useState, useEffect } from 'react';
import Loader from './components/Loader';

function ComplexPage() {
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingComments, setLoadingComments] = useState(true);

  useEffect(() => {
    // Load users
    fetchUsers().then(() => setLoadingUsers(false));
    
    // Load posts
    fetchPosts().then(() => setLoadingPosts(false));
    
    // Load comments
    fetchComments().then(() => setLoadingComments(false));
  }, []);

  const allLoaded = !loadingUsers && !loadingPosts && !loadingComments;

  if (!allLoaded) {
    return (
      <Loader 
        fullScreen 
        type="bars" 
        message="Loading page content..." 
      />
    );
  }

  return (
    <div className="page">
      <section>
        <h2>Users</h2>
        {loadingUsers ? <Loader size="small" /> : <UserList />}
      </section>

      <section>
        <h2>Posts</h2>
        {loadingPosts ? <Loader size="small" type="dots" /> : <PostList />}
      </section>

      <section>
        <h2>Comments</h2>
        {loadingComments ? <Loader size="small" type="pulse" /> : <CommentList />}
      </section>
    </div>
  );
}
```

### 7. Global Loading Context

```jsx
// LoadingContext.js
import { createContext, useContext, useState } from 'react';
import Loader from './components/Loader';

const LoadingContext = createContext();

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('Loading...');

  const showLoading = (msg = 'Loading...') => {
    setMessage(msg);
    setLoading(true);
  };

  const hideLoading = () => {
    setLoading(false);
  };

  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading }}>
      {loading && <Loader fullScreen type="pulse" message={message} />}
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => useContext(LoadingContext);

// Usage in components
function MyComponent() {
  const { showLoading, hideLoading } = useLoading();

  const fetchData = async () => {
    showLoading('Fetching data...');
    await api.getData();
    hideLoading();
  };

  return <button onClick={fetchData}>Load Data</button>;
}
```

---

## Props API

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `size` | `'small'` \| `'medium'` \| `'large'` | `'medium'` | Size of the spinner |
| `type` | `'spinner'` \| `'dots'` \| `'pulse'` \| `'bars'` | `'spinner'` | Animation style |
| `message` | `string` | `'Loading...'` | Loading message text |
| `fullScreen` | `boolean` | `false` | Show as fullscreen overlay |
| `color` | `string` | `''` | Custom color (hex, rgb, etc.) |
| `inline` | `boolean` | `false` | Display inline (for buttons, etc.) |

---

## Animation Types

### 1. Spinner (Circular)
- **Best for:** General loading, page transitions
- **Style:** Classic rotating circle
- **Speed:** Fast (1s rotation)

```jsx
<Loader type="spinner" />
```

### 2. Dots (Bouncing)
- **Best for:** Short waits, inline loading
- **Style:** Three bouncing dots
- **Speed:** Medium (1.4s cycle)

```jsx
<Loader type="dots" />
```

### 3. Pulse (Expanding Rings)
- **Best for:** Continuous processes, background tasks
- **Style:** Expanding pulse rings
- **Speed:** Slow (2s cycle)

```jsx
<Loader type="pulse" />
```

### 4. Bars (Equalizer)
- **Best for:** Data processing, uploads/downloads
- **Style:** Four animated bars
- **Speed:** Medium (1.2s cycle)

```jsx
<Loader type="bars" />
```

---

## Styling Tips

### Match Your Brand

```jsx
// Use CSS variables in your global styles
:root {
  --primary-color: #your-brand-color;
}

// Loader will automatically use it
<Loader />

// Or override per instance
<Loader color="#your-color" />
```

### Custom Container

```jsx
// Wrap in custom container for more control
<div style={{ padding: '40px', background: '#f0f0f0' }}>
  <Loader type="pulse" />
</div>
```

### Combined with Cards

```jsx
<div className="card">
  <div className="card-header">
    <h3>Dashboard</h3>
  </div>
  <div className="card-body">
    {loading ? (
      <Loader type="bars" message="Loading dashboard data..." />
    ) : (
      <DashboardContent />
    )}
  </div>
</div>
```

---

## Accessibility

The loader component includes:

- **Reduced Motion Support**: Slower animations for users with motion sensitivity
- **ARIA Labels**: (can be added for screen readers)
- **Keyboard Navigation**: Doesn't interfere with tab order
- **High Contrast**: Works in dark/light modes

### Adding Screen Reader Support

```jsx
// Enhanced with ARIA
<div role="status" aria-live="polite" aria-busy="true">
  <Loader />
  <span className="sr-only">Loading content, please wait...</span>
</div>
```

---

## Performance Tips

1. **Conditional Rendering**: Only render when actually loading
   ```jsx
   {loading && <Loader />}
   ```

2. **Debounce Fast Operations**: Don't show loader for < 300ms operations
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
   ```

3. **Lazy Load Heavy Content**: Use with React Suspense
   ```jsx
   <Suspense fallback={<Loader />}>
     <HeavyComponent />
   </Suspense>
   ```

---

## Common Patterns

### Pattern 1: Fetch on Mount
```jsx
useEffect(() => {
  setLoading(true);
  fetchData()
    .then(setData)
    .finally(() => setLoading(false));
}, []);
```

### Pattern 2: Optimistic Updates
```jsx
const handleUpdate = async () => {
  // Update UI immediately
  updateLocalState(newData);
  
  try {
    await api.update(newData);
  } catch (error) {
    // Rollback on error
    revertLocalState();
    setError(error);
  }
};
```

### Pattern 3: Skeleton Screens
```jsx
// Combine with skeleton for better UX
{loading ? (
  <SkeletonLoader />
) : (
  <Content />
)}

// Full loading for initial load
{initialLoading && <Loader fullScreen />}
```

---

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Next Steps

1. Add to your existing pages (Dashboard, Result, MCQTest, etc.)
2. Create a loading context for global loading states
3. Combine with toast notifications for better feedback
4. Add skeleton screens for content-heavy pages

---

## Troubleshooting

**Loader not showing?**
- Check if `loading` state is actually `true`
- Verify Loader.css is imported
- Check z-index if using fullScreen mode

**Animation not smooth?**
- Check browser console for errors
- Verify CSS animations are enabled
- Test in different browsers

**Color not applying?**
- Use valid CSS color values (hex, rgb, hsl)
- Check if CSS variables are defined
- Use inline style as fallback
