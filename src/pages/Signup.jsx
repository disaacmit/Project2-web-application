
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState('');
  const { signUp }              = useAuth();
  const navigate                = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email.trim())           { setError('Please enter your email address.');          return; }
    if (!password.trim())        { setError('Please enter a password.');                  return; }
    if (password.length < 6)     { setError('Password must be at least 6 characters.');   return; }
    if (password !== confirm)    { setError('Passwords do not match. Please try again.'); return; }

    setLoading(true);
    const { data, error: signUpError } = await signUp(
      email.trim(),
      password,
      fullName.trim() || 'Liberian Citizen'
    );
    setLoading(false);

    if (signUpError) {
      if (signUpError.message?.includes('already registered')) {
        setError('An account with this email already exists. Please sign in.');
      } else {
        setError(signUpError.message || 'Signup failed. Please try again.');
      }
      return;
    }

    if (data?.session) {
     
      navigate('/');
    } else {
     
      setSuccess(` Account created! Check your inbox at ${email} and click the confirmation link, then sign in.`);
    }
  };

  const passwordsMatch = confirm.length > 0 && password === confirm;
  const passwordsDiff  = confirm.length > 0 && password !== confirm;

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Header */}
        <div className="auth-header">
          <span className="auth-flag">🇱🇷</span>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join and know your rights</p>
        </div>

        <h2 className="auth-form-title">Sign Up</h2>
        <p className="auth-form-sub">Create your free account</p>

        {/* Error */}
        {error && (
          <div className="alert alert-error"> {error}</div>
        )}

        {/* Success */}
        {success && (
          <div className="alert alert-success">
            <div>{success}</div>
            <Link to="/login" className="btn btn-success btn-full" style={{ marginTop: 10 }}>
              Go to Login 
            </Link>
          </div>
        )}

        {/* Form */}
        {!success && (
          <form onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="input-group">
              <label>
                Full Name <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(optional)</span>
              </label>
              <div className="input-wrap">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={e => { setFullName(e.target.value); setError(''); }}
                  autoCapitalize="words"
                  autoFocus
                />
              </div>
            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email <span style={{ color: 'var(--error)' }}>*</span></label>
              <div className="input-wrap">
                <span className="input-icon"> </span>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  autoComplete="email"
                />
                {email.includes('@') && email.includes('.') && (
                  <span style={{ color: 'var(--success)' }}>✓</span>
                )}
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password <span style={{ color: 'var(--error)' }}>*</span></label>
              <div className="input-wrap">
                <span className="input-icon"> </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  autoComplete="new-password"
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

            {/* Confirm Password */}
            <div className="input-group">
              <label>Confirm Password <span style={{ color: 'var(--error)' }}>*</span></label>
              <div className="input-wrap" style={{
                borderColor: passwordsMatch
                  ? 'var(--success)'
                  : passwordsDiff
                  ? 'var(--error)'
                  : undefined,
              }}>
                <span className="input-icon"> </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Re-enter password"
                  value={confirm}
                  onChange={e => { setConfirm(e.target.value); setError(''); }}
                  autoComplete="new-password"
                />
                {passwordsMatch && <span style={{ color: 'var(--success)' }}>✓</span>}
                {passwordsDiff  && <span style={{ color: 'var(--error)'   }}>✗</span>}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-secondary btn-full btn-lg"
              disabled={loading}
              style={{ marginTop: 8 }}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            <div className="divider-text">or</div>

            <p className="auth-switch">
              Already have an account?{' '}
              <Link to="/login" className="auth-link">Sign In</Link>
            </p>
          </form>
        )}
      </div>

      <p className="auth-footer">  "The love of liberty brought us here"</p>

      <style>{`
        .auth-page {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--secondary), #001a4d);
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
        .auth-header      { text-align: center; margin-bottom: 20px; }
        .auth-flag        { font-size: 44px; }
        .auth-title       { font-size: 20px; font-weight: 900; color: var(--text); margin-top: 8px; }
        .auth-subtitle    { font-size: 13px; color: var(--text-muted); }
        .auth-form-title  { font-size: 22px; font-weight: 800; color: var(--text); margin-bottom: 4px; }
        .auth-form-sub    { font-size: 14px; color: var(--text-secondary); margin-bottom: 20px; }
        .show-pass-btn    { background: none; border: none; cursor: pointer; font-size: 16px; padding: 0; }
        .auth-switch      { text-align: center; font-size: 14px; color: var(--text-secondary); }
        .auth-link        { color: var(--secondary); font-weight: 700; text-decoration: none; }
        .auth-link:hover  { text-decoration: underline; }
        .auth-footer      { color: rgba(255,255,255,0.5); font-size: 12px; }
      `}</style>
    </div>
  );
}