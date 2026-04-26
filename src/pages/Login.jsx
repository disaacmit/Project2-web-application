
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const { signIn }              = useAuth();
  const navigate                = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim())    { setError('Please enter your email address.'); return; }
    if (!password.trim()) { setError('Please enter your password.');       return; }

    setLoading(true);
    const { error: signInError } = await signIn(email.trim(), password);
    setLoading(false);

    if (signInError) {
      if (signInError.message?.includes('Email not confirmed')) {
        setError('Please confirm your email before signing in. Check your inbox.');
      } else if (signInError.message?.includes('Invalid login credentials')) {
        setError('Incorrect email or password. Please try again.');
      } else {
        setError(signInError.message || 'Login failed. Please try again.');
      }
      return;
    }

    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Header */}
        <div className="auth-header">
          <span className="auth-flag">🇱🇷</span>
          <h1 className="auth-title">Liberia Constitution</h1>
          <p className="auth-subtitle">Know Your Rights</p>
        </div>

        <h2 className="auth-form-title">Welcome Back</h2>
        <p className="auth-form-sub">Sign in to your account</p>

        {/* Error */}
        {error && (
          <div className="alert alert-error">
             {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <div className="input-wrap">
              <span className="input-icon"> </span>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                autoComplete="email"
                autoFocus
              />
              {email.includes('@') && email.includes('.') && (
                <span style={{ color: 'var(--success)' }}>✓</span>
              )}
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-wrap">
              <span className="input-icon"> </span>
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="show-pass-btn"
                onClick={() => setShowPass(s => !s)}
              >
                {showPass ? ' ' : ' '}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full btn-lg"
            disabled={loading}
            style={{ marginTop: 8 }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="divider-text">or</div>

        <p className="auth-switch">
          Don't have an account?{' '}
          <Link to="/signup" className="auth-link">Create one free</Link>
        </p>
      </div>

      <p className="auth-footer">"The love of liberty brought us here"</p>

      <style>{`
        .auth-page {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px;
          gap: 16px;
        }
        .auth-card {
          background: var(--surface);
          border-radius: var(--radius-xl);
          padding: 36px;
          width: 100%;
          max-width: 420px;
          box-shadow: var(--shadow-lg);
        }
        .auth-header {
          text-align: center;
          margin-bottom: 24px;
        }
        .auth-flag         { font-size: 48px; }
        .auth-title        { font-size: 20px; font-weight: 900; color: var(--text); margin-top: 8px; }
        .auth-subtitle     { font-size: 13px; color: var(--text-muted); }
        .auth-form-title   { font-size: 22px; font-weight: 800; color: var(--text); margin-bottom: 4px; }
        .auth-form-sub     { font-size: 14px; color: var(--text-secondary); margin-bottom: 20px; }
        .show-pass-btn     { background: none; border: none; cursor: pointer; font-size: 16px; padding: 0; }
        .auth-switch       { text-align: center; font-size: 14px; color: var(--text-secondary); }
        .auth-link         { color: var(--primary); font-weight: 700; text-decoration: none; }
        .auth-link:hover   { text-decoration: underline; }
        .auth-footer       { color: rgba(255,255,255,0.6); font-size: 12px; }
      `}</style>
    </div>
  );
}
