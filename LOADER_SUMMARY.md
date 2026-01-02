# Loading Spinner - Quick Reference

## 🎯 What It Does

Reusable loading spinner component with multiple animation styles, customizable sizes, colors, and display modes.

---

## ✅ Features

- 4 animation types (spinner, dots, pulse, bars)
- 3 sizes (small, medium, large)
- Fullscreen overlay mode
- Inline display for buttons/forms
- Custom colors and messages
- Dark mode support
- Responsive and accessible

---

## 🚀 Quick Examples

### Basic Usage

```jsx
import Loader from './components/Loader';

// Default spinner
<Loader />

// Different types
<Loader type="dots" />
<Loader type="pulse" />
<Loader type="bars" />

// Different sizes
<Loader size="small" />
<Loader size="large" />

// Custom message
<Loader message="Loading data..." />
```

### Fullscreen Loading

```jsx
{isLoading && (
  <Loader 
    fullScreen 
    type="pulse" 
    message="Loading dashboard..." 
  />
)}
```

### Inline Loading (Buttons)

```jsx
<button disabled={loading}>
  {loading ? (
    <Loader inline size="small" message="Saving..." />
  ) : (
    'Save'
  )}
</button>
```

### Custom Colors

```jsx
<Loader color="#10b981" type="dots" />
<Loader color="#ef4444" type="bars" />
```

---

## 📊 Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'spinner'` \| `'dots'` \| `'pulse'` \| `'bars'` | `'spinner'` | Animation style |
| `size` | `'small'` \| `'medium'` \| `'large'` | `'medium'` | Spinner size |
| `message` | `string` | `'Loading...'` | Loading message |
| `fullScreen` | `boolean` | `false` | Fullscreen overlay |
| `color` | `string` | `''` | Custom color |
| `inline` | `boolean` | `false` | Inline display |

---

## 🎨 Animation Types

### Spinner
- Classic rotating circle
- Best for: General loading
- Speed: Fast (1s)

### Dots
- Three bouncing dots
- Best for: Short waits, inline
- Speed: Medium (1.4s)

### Pulse
- Expanding rings
- Best for: Background tasks
- Speed: Slow (2s)

### Bars
- Animated equalizer bars
- Best for: Data processing
- Speed: Medium (1.2s)

---

## 💻 Common Patterns

### Page Loading

```jsx
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchData().finally(() => setLoading(false));
}, []);

if (loading) {
  return <Loader fullScreen message="Loading page..." />;
}

return <PageContent />;
```

### API Call

```jsx
const [loading, setLoading] = useState(false);

const fetchData = async () => {
  setLoading(true);
  try {
    await api.getData();
  } finally {
    setLoading(false);
  }
};

return loading ? <Loader /> : <DataTable />;
```

### Form Submit

```jsx
const [submitting, setSubmitting] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setSubmitting(true);
  await api.submit(data);
  setSubmitting(false);
};

return (
  <button type="submit" disabled={submitting}>
    {submitting ? (
      <Loader inline size="small" message="Submitting..." />
    ) : (
      'Submit'
    )}
  </button>
);
```

---

## 🎯 Size Guidelines

### Small (24-36px)
- Inline in buttons
- Form inputs
- Small cards
- Navigation items

### Medium (48-60px)
- Page sections
- Cards
- Modals
- Default choice

### Large (64-80px)
- Full page loading
- Hero sections
- Important processes
- Splash screens

---

## 🎨 CSS Classes

```css
.loader-container       /* Main container */
.loader-fullscreen      /* Fullscreen overlay */
.loader-inline          /* Inline display */
.loader-content         /* Content wrapper */
.loader-message         /* Loading message */

/* Spinner types */
.loader-spinner         /* Circular spinner */
.loader-dots            /* Bouncing dots */
.loader-pulse           /* Pulse rings */
.loader-bars            /* Animated bars */

/* Sizes */
.loader-small          /* Small size */
.loader-medium         /* Medium size */
.loader-large          /* Large size */
```

---

## 🎨 Custom Styling

### Using CSS Variables

```css
:root {
  --primary-color: #your-color;
}
```

### Inline Styles

```jsx
<Loader color="#ff6b6b" />
```

### Custom Container

```jsx
<div style={{ padding: '40px', background: '#f0f0f0' }}>
  <Loader />
</div>
```

---

## 🔥 Pro Tips

1. **Debounce Fast Operations**
   ```jsx
   // Don't show loader for < 300ms operations
   const timer = setTimeout(() => setShowLoader(true), 300);
   ```

2. **Use with Suspense**
   ```jsx
   <Suspense fallback={<Loader />}>
     <LazyComponent />
   </Suspense>
   ```

3. **Conditional Rendering**
   ```jsx
   {loading && <Loader />}
   ```

4. **Global Loading State**
   ```jsx
   const { showLoading, hideLoading } = useLoading();
   ```

5. **Multiple States**
   ```jsx
   {loadingData && <Loader type="bars" />}
   {processingPayment && <Loader type="pulse" fullScreen />}
   ```

---

## 📱 Responsive Behavior

- **Desktop**: Full animations, larger sizes
- **Tablet**: Adjusted sizes, smooth animations
- **Mobile**: Optimized for touch, reduced sizes
- **Reduced Motion**: Slower, simpler animations

---

## ♿ Accessibility

- Respects `prefers-reduced-motion`
- Works with screen readers (add ARIA)
- No keyboard trap
- High contrast support
- Dark mode compatible

```jsx
// Add ARIA support
<div role="status" aria-live="polite">
  <Loader />
  <span className="sr-only">Loading, please wait</span>
</div>
```

---

## 🐛 Troubleshooting

**Not showing?**
- Check `loading` state is `true`
- Verify CSS is imported
- Check z-index for fullScreen

**Wrong color?**
- Use valid CSS colors
- Check CSS variable is defined
- Try inline color prop

**Animation jerky?**
- Clear browser cache
- Check for CSS conflicts
- Test in different browser

---

## 📦 Real-World Uses

### Login Page
```jsx
{logging && <Loader fullScreen type="pulse" message="Authenticating..." />}
```

### Dashboard
```jsx
{loading ? <Loader type="bars" /> : <DashboardContent />}
```

### Data Table
```jsx
{fetching ? <Loader size="small" type="dots" /> : <Table data={data} />}
```

### Button Actions
```jsx
<button disabled={saving}>
  {saving ? <Loader inline size="small" /> : '💾 Save'}
</button>
```

### File Upload
```jsx
{uploading && <Loader type="bars" message={`Uploading... ${progress}%`} />}
```

---

## 🎯 When to Use Each Type

| Type | Use Case | Example |
|------|----------|---------|
| **Spinner** | General loading | Page loads, API calls |
| **Dots** | Short operations | Form validation, search |
| **Pulse** | Background tasks | Auto-save, sync |
| **Bars** | Data processing | File upload, downloads |

---

## 📚 Full Documentation

See **LOADER_GUIDE.md** for:
- Complete API reference
- Advanced patterns
- Global loading context
- Performance optimization
- Backend integration examples

---

**Quick Start:** Just import and use!

```jsx
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);
  
  if (loading) return <Loader />;
  return <YourContent />;
}
```
