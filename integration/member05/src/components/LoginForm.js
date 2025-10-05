import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const LoginForm = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await onLogin(formData);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="panel fade-in">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-accent">⚡</span> CyberEvents
        </h1>
        <p className="text-secondary">Enter the future of event planning</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            placeholder="your@email.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your password"
            required
          />
        </div>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span>
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary btn-large w-full"
        >
          {loading ? (
            <>
              <div className="spinner w-5 h-5 mr-2"></div>
              Connecting...
            </>
          ) : (
            'Login'
          )}
        </button>

        <div className="text-center">
          <p className="text-secondary">
            Don't have an account?{' '}
            <Link to="/signup" className="text-accent hover:text-neon-green">
              Sign up here
            </Link>
          </p>
        </div>
      </form>

      {/* Demo credentials hint */}
      <div className="mt-8 p-4 bg-tertiary-bg rounded-lg border border-border-color">
        <h4 className="text-accent mb-2">🚀 Quick Demo</h4>
        <p className="text-secondary text-sm">
          Create a new account or use the demo to explore the cyberpunk event planner!
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
