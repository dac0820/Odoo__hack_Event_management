import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';
import { API_BASE_URL } from '../../api';

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: 'admin@apexexpense.com',
    password: 'admin123'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const formData = new URLSearchParams();
    formData.append('username', credentials.email);
    formData.append('password', credentials.password);

    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('access_token', data.access_token);

        const userResponse = await fetch(`${API_BASE_URL}/api/users/me`, {
          headers: {
            'Authorization': `Bearer ${data.access_token}`,
          },
        });

        if (userResponse.ok) {
          const userData = await userResponse.json();
          localStorage.setItem('user', JSON.stringify(userData));
          setIsSuccess(true);
          setTimeout(() => {
            navigate('/dashboard');
          }, 800);
        } else {
          setError('Failed to fetch user details.');
          setIsLoading(false);
        }
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Invalid email or password. Please try again.');
        setIsLoading(false);
      }
    } catch (error) {
      setError('An error occurred. Please try again later.');
      setIsLoading(false);
    }
  };

  const fillCredentials = (role) => {
    const users = {
        admin: { email: 'admin@apexexpense.com', password: 'admin123' },
        manager: { email: 'manager@apexexpense.com', password: 'manager123' },
        employee: { email: 'employee@apexexpense.com', password: 'employee123' },
    };
    if (users[role]) {
      setCredentials(users[role]);
    }
  };

  return (
    <div className="login-container">
        <div className={`login-card animated-card ${isSuccess ? 'success-animation' : ''}`}>
            <div className="login-header">
                <h2 className="animated-title">ApexExpense Login</h2>
                <p>Welcome to the enterprise expense management system</p>
            </div>

            {error && (
                <div className="error-message animated-shake">
                    {error}
                </div>
            )}

            {isSuccess && (
                <div className="success-message animated-bounce">
                    <span className="success-icon">✓</span>
                    Login successful! Redirecting...
                </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group animated-input">
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={credentials.email}
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                        disabled={isLoading || isSuccess}
                        className={isLoading || isSuccess ? 'disabled' : ''}
                    />
                </div>

                <div className="form-group animated-input">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                        placeholder="Enter your password"
                        disabled={isLoading || isSuccess}
                        className={isLoading || isSuccess ? 'disabled' : ''}
                    />
                </div>

                <button
                    type="submit"
                    className={`login-btn ${isLoading ? 'loading' : ''} ${isSuccess ? 'success' : ''}`}
                    disabled={isLoading || isSuccess}
                >
                    {isLoading ? (
                        <>
                            <span className="loading-spinner"></span>
                            Authenticating...
                        </>
                    ) : isSuccess ? (
                        <>
                            <span className="success-icon">✓</span>
                            Success!
                        </>
                    ) : (
                        'Sign In'
                    )}
                </button>
            </form>

            <div className="login-footer">
                <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                <h3>Test Credentials:</h3>
                <div className="role-buttons">
                    <button
                        type="button"
                        className="role-btn admin"
                        onClick={() => fillCredentials('admin')}
                    >
                        Admin Credentials
                    </button>
                    <button
                        type="button"
                        className="role-btn manager"
                        onClick={() => fillCredentials('manager')}
                    >
                        Manager Credentials
                    </button>
                    <button
                        type="button"
                        className="role-btn employee"
                        onClick={() => fillCredentials('employee')}
                    >
                        Employee Credentials
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Login;