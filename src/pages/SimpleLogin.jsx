import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

/**
 * SIMPLE LOGIN PAGE - For Testing
 * This bypasses AuthContext to test if the issue is there
 */
const SimpleLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    console.log('=== SIMPLE LOGIN TEST ===');
    console.log('1. Form submitted with:', formData.email);

    try {
      // Direct API call
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      console.log('2. API Response status:', response.status);
      
      const data = await response.json();
      console.log('3. API Response data:', data);

      if (data.success && data.data.token) {
        console.log('4. Login successful!');
        
        // Store in localStorage
        localStorage.setItem('auth_token', data.data.token);
        localStorage.setItem('user_data', JSON.stringify(data.data.user));
        
        console.log('5. Stored in localStorage');
        console.log('   Token:', localStorage.getItem('auth_token') ? 'YES' : 'NO');
        console.log('   User:', localStorage.getItem('user_data') ? 'YES' : 'NO');
        
        setMessage('✅ Login successful! Redirecting...');
        
        // Wait a moment then redirect
        setTimeout(() => {
          console.log('6. Navigating to dashboard...');
          const role = data.data.user.role;
          
          if (role === 'admin') {
            console.log('7. Redirecting to /admin/dashboard');
            navigate('/admin/dashboard', { replace: true });
          } else {
            console.log('7. Redirecting to /student/dashboard');
            navigate('/student/dashboard', { replace: true });
          }
        }, 1000);
        
      } else {
        console.log('4. Login failed:', data.message);
        setMessage('❌ ' + (data.message || 'Login failed'));
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('❌ Connection error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🧪</div>
          <h1 className="auth-title">Simple Login Test</h1>
          <p className="auth-subtitle">Testing without AuthContext</p>
        </div>

        {message && (
          <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="testuser789@example.com"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="test1234"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Test Login'}
          </button>
        </form>

        <div className="auth-footer">
          <p className="footer-text" style={{ fontSize: '12px', color: '#666' }}>
            Test account: testuser789@example.com / test1234
            <br />
            <strong>Open Console (F12) to see detailed logs!</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SimpleLogin;
