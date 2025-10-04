import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../api';
import './Login.css';

const Signup = () => {
  const [credentials, setCredentials] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Employee',
    employee_type: 'Permanent',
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

    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          navigate('/login');
        }, 800);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to sign up. Please try again.');
        setIsLoading(false);
      }
    } catch (error) {
      setError('An error occurred. Please try again later.');
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
        <div className={`login-card animated-card ${isSuccess ? 'success-animation' : ''}`}>
            <div className="login-header">
                <h2 className="animated-title">Sign Up</h2>
                <p>Create a new account</p>
            </div>

            {error && (
                <div className="error-message animated-shake">
                    {error}
                </div>
            )}

            {isSuccess && (
                <div className="success-message animated-bounce">
                    <span className="success-icon">✓</span>
                    Sign up successful! Redirecting to login...
                </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group animated-input">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={credentials.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        disabled={isLoading || isSuccess}
                        className={isLoading || isSuccess ? 'disabled' : ''}
                    />
                </div>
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
                        maxLength="72"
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
                            Signing up...
                        </>
                    ) : isSuccess ? (
                        <>
                            <span className="success-icon">✓</span>
                            Success!
                        </>
                    ) : (
                        'Sign Up'
                    )}
                </button>
            </form>
        </div>
    </div>
  );
};

export default Signup;
