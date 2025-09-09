import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

const PasswordStrengthIndicator = ({ password }) => {
  const getStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const getStrengthClass = () => {
    const strength = getStrength();
    if (strength <= 1) return 'strength-weak';
    if (strength === 2) return 'strength-fair';
    if (strength === 3) return 'strength-good';
    if (strength === 4) return 'strength-strong';
    return '';
  };

  return (
    <div className="password-strength-container">
      <div className="password-strength-bar">
        <div className={`password-strength-fill ${getStrengthClass()}`} />
      </div>
    </div>
  );
};

const AuthForm = ({ type = 'login' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const endpoint = type === 'login' ? '/login' : '/register';
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(type === 'login' ? 'Login successful!' : 'Account created successfully!');
        localStorage.setItem('user', JSON.stringify(data.user));
        setTimeout(() => navigate('/'), 1000);
      } else {
        setError(data.error || 'An error occurred');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen auth-gradient">
      <div className="auth-card slide-up">
        <div className="auth-header">
          <h2 className="auth-title">
            {type === 'login' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="auth-subtitle">
            {type === 'login' 
              ? 'Sign in to continue your journey with VoxAI'
              : 'Start your journey to better speaking skills'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="password-input-container">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="password-toggle-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {type === 'signup' && <PasswordStrengthIndicator password={password} />}
          </div>

          {error && (
            <div className="auth-message error-message">
              <AlertCircle className="h-5 w-5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="auth-message success-message">
              <span>{success}</span>
            </div>
          )}

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? (
              <div className="spinner" />
            ) : (
              type === 'login' ? 'Sign in' : 'Create account'
            )}
          </button>

          <div className="form-group text-center">
            <span className="auth-subtitle">
              {type === 'login' ? "Don't have an account? " : 'Already have an account? '}
            </span>
            <a
              href={type === 'login' ? '/signup' : '/login'}
              className="auth-link"
            >
              {type === 'login' ? 'Sign up' : 'Sign in'}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export const Login = () => <AuthForm type="login" />;
export const SignUp = () => <AuthForm type="signup" />;

export default { Login, SignUp };