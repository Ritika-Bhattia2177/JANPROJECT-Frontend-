import React, { useState } from 'react';
import Loader from './Loader';
import '../styles/LoaderDemo.css';

/**
 * Loader Component Demo Page
 * Showcases all loader variations and use cases
 */
const LoaderDemo = () => {
  const [showFullScreen, setShowFullScreen] = useState(false);
  const [buttonLoading, setButtonLoading] = useState({
    save: false,
    delete: false,
    submit: false,
    upload: false,
  });

  // Simulate async operation
  const simulateAsync = async (key) => {
    setButtonLoading(prev => ({ ...prev, [key]: true }));
    await new Promise(resolve => setTimeout(resolve, 2000));
    setButtonLoading(prev => ({ ...prev, [key]: false }));
  };

  const showFullScreenLoader = () => {
    setShowFullScreen(true);
    setTimeout(() => setShowFullScreen(false), 3000);
  };

  return (
    <div className="loader-demo">
      <div className="demo-header">
        <h1>🔄 Loading Spinner Component Demo</h1>
        <p>Explore all variations and use cases of the Loader component</p>
      </div>

      {/* Fullscreen Demo */}
      {showFullScreen && (
        <Loader fullScreen type="pulse" message="Loading fullscreen overlay..." />
      )}

      {/* Types Section */}
      <section className="demo-section">
        <h2>Animation Types</h2>
        <div className="demo-grid">
          <div className="demo-card">
            <h3>Spinner</h3>
            <p>Classic rotating circle</p>
            <Loader type="spinner" />
            <code>type="spinner"</code>
          </div>

          <div className="demo-card">
            <h3>Dots</h3>
            <p>Bouncing dots animation</p>
            <Loader type="dots" />
            <code>type="dots"</code>
          </div>

          <div className="demo-card">
            <h3>Pulse</h3>
            <p>Expanding rings</p>
            <Loader type="pulse" />
            <code>type="pulse"</code>
          </div>

          <div className="demo-card">
            <h3>Bars</h3>
            <p>Animated equalizer bars</p>
            <Loader type="bars" />
            <code>type="bars"</code>
          </div>
        </div>
      </section>

      {/* Sizes Section */}
      <section className="demo-section">
        <h2>Sizes</h2>
        <div className="demo-grid">
          <div className="demo-card">
            <h3>Small</h3>
            <Loader size="small" type="spinner" />
            <code>size="small"</code>
          </div>

          <div className="demo-card">
            <h3>Medium (Default)</h3>
            <Loader size="medium" type="spinner" />
            <code>size="medium"</code>
          </div>

          <div className="demo-card">
            <h3>Large</h3>
            <Loader size="large" type="spinner" />
            <code>size="large"</code>
          </div>
        </div>
      </section>

      {/* Colors Section */}
      <section className="demo-section">
        <h2>Custom Colors</h2>
        <div className="demo-grid">
          <div className="demo-card">
            <h3>Success</h3>
            <Loader type="spinner" color="#10b981" />
            <code>color="#10b981"</code>
          </div>

          <div className="demo-card">
            <h3>Warning</h3>
            <Loader type="dots" color="#f59e0b" />
            <code>color="#f59e0b"</code>
          </div>

          <div className="demo-card">
            <h3>Danger</h3>
            <Loader type="pulse" color="#ef4444" />
            <code>color="#ef4444"</code>
          </div>

          <div className="demo-card">
            <h3>Info</h3>
            <Loader type="bars" color="#3b82f6" />
            <code>color="#3b82f6"</code>
          </div>
        </div>
      </section>

      {/* Messages Section */}
      <section className="demo-section">
        <h2>Custom Messages</h2>
        <div className="demo-grid">
          <div className="demo-card">
            <Loader type="spinner" message="Loading data..." />
          </div>

          <div className="demo-card">
            <Loader type="dots" message="Please wait..." />
          </div>

          <div className="demo-card">
            <Loader type="pulse" message="Processing..." />
          </div>

          <div className="demo-card">
            <Loader type="bars" message="Fetching results..." />
          </div>
        </div>
      </section>

      {/* Inline Loading Section */}
      <section className="demo-section">
        <h2>Inline Loading (Buttons)</h2>
        <div className="demo-buttons">
          <button 
            onClick={() => simulateAsync('save')}
            disabled={buttonLoading.save}
            className="demo-btn demo-btn-primary"
          >
            {buttonLoading.save ? (
              <Loader inline size="small" message="Saving..." />
            ) : (
              '💾 Save'
            )}
          </button>

          <button 
            onClick={() => simulateAsync('delete')}
            disabled={buttonLoading.delete}
            className="demo-btn demo-btn-danger"
          >
            {buttonLoading.delete ? (
              <Loader inline size="small" message="Deleting..." color="#ef4444" />
            ) : (
              '🗑️ Delete'
            )}
          </button>

          <button 
            onClick={() => simulateAsync('submit')}
            disabled={buttonLoading.submit}
            className="demo-btn demo-btn-success"
          >
            {buttonLoading.submit ? (
              <Loader inline size="small" message="Submitting..." type="dots" />
            ) : (
              '✓ Submit'
            )}
          </button>

          <button 
            onClick={() => simulateAsync('upload')}
            disabled={buttonLoading.upload}
            className="demo-btn demo-btn-info"
          >
            {buttonLoading.upload ? (
              <Loader inline size="small" message="Uploading..." type="bars" />
            ) : (
              '📤 Upload'
            )}
          </button>
        </div>
      </section>

      {/* Fullscreen Section */}
      <section className="demo-section">
        <h2>Fullscreen Overlay</h2>
        <button 
          onClick={showFullScreenLoader}
          className="demo-btn demo-btn-large"
        >
          🚀 Show Fullscreen Loader (3s)
        </button>
        <p className="demo-hint">Blocks entire screen with overlay</p>
      </section>

      {/* Real-World Examples */}
      <section className="demo-section">
        <h2>Real-World Examples</h2>
        
        <div className="demo-example">
          <h3>Card Loading</h3>
          <div className="example-card">
            <div className="card-header">
              <h4>User Statistics</h4>
            </div>
            <div className="card-body">
              <Loader type="bars" message="Loading statistics..." size="small" />
            </div>
          </div>
        </div>

        <div className="demo-example">
          <h3>Table Loading</h3>
          <div className="example-table">
            <h4>Data Table</h4>
            <Loader type="dots" message="Fetching table data..." />
          </div>
        </div>

        <div className="demo-example">
          <h3>Form Validation</h3>
          <div className="example-form">
            <input type="text" placeholder="Email address" />
            <Loader inline size="small" type="dots" message="Validating..." />
          </div>
        </div>
      </section>

      {/* Combinations Section */}
      <section className="demo-section">
        <h2>Creative Combinations</h2>
        <div className="demo-grid">
          <div className="demo-card">
            <h3>Small Dots - Success</h3>
            <Loader size="small" type="dots" color="#10b981" message="Saved!" />
          </div>

          <div className="demo-card">
            <h3>Large Pulse - Info</h3>
            <Loader size="large" type="pulse" color="#3b82f6" message="Syncing..." />
          </div>

          <div className="demo-card">
            <h3>Medium Bars - Warning</h3>
            <Loader size="medium" type="bars" color="#f59e0b" message="Processing..." />
          </div>

          <div className="demo-card">
            <h3>Large Spinner - Primary</h3>
            <Loader size="large" type="spinner" message="Loading..." />
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section className="demo-section">
        <h2>Quick Copy Examples</h2>
        <div className="code-examples">
          <div className="code-block">
            <h4>Basic Page Loading</h4>
            <pre>{`if (loading) {
  return <Loader fullScreen message="Loading page..." />;
}`}</pre>
          </div>

          <div className="code-block">
            <h4>Button Loading State</h4>
            <pre>{`<button disabled={loading}>
  {loading ? (
    <Loader inline size="small" message="Saving..." />
  ) : (
    'Save'
  )}
</button>`}</pre>
          </div>

          <div className="code-block">
            <h4>Conditional Section</h4>
            <pre>{`{loading ? (
  <Loader type="bars" message="Loading..." />
) : (
  <DataContent />
)}`}</pre>
          </div>

          <div className="code-block">
            <h4>Custom Styled</h4>
            <pre>{`<Loader 
  type="pulse"
  size="large"
  color="#10b981"
  message="Almost there..."
/>`}</pre>
          </div>
        </div>
      </section>

      {/* Props Reference */}
      <section className="demo-section">
        <h2>Props Reference</h2>
        <table className="props-table">
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>type</code></td>
              <td>string</td>
              <td>'spinner'</td>
              <td>'spinner' | 'dots' | 'pulse' | 'bars'</td>
            </tr>
            <tr>
              <td><code>size</code></td>
              <td>string</td>
              <td>'medium'</td>
              <td>'small' | 'medium' | 'large'</td>
            </tr>
            <tr>
              <td><code>message</code></td>
              <td>string</td>
              <td>'Loading...'</td>
              <td>Loading message text</td>
            </tr>
            <tr>
              <td><code>fullScreen</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>Show as fullscreen overlay</td>
            </tr>
            <tr>
              <td><code>color</code></td>
              <td>string</td>
              <td>''</td>
              <td>Custom color (hex, rgb, etc.)</td>
            </tr>
            <tr>
              <td><code>inline</code></td>
              <td>boolean</td>
              <td>false</td>
              <td>Display inline (for buttons)</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Footer */}
      <footer className="demo-footer">
        <p>📚 See <strong>LOADER_GUIDE.md</strong> and <strong>LOADER_SUMMARY.md</strong> for complete documentation</p>
      </footer>
    </div>
  );
};

export default LoaderDemo;
