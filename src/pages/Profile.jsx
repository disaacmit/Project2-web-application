import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth }      from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useProgress }  from '../context/ProgressContext';
import ProgressBar      from '../components/ProgressBar';
import { CONSTITUTION_DATA } from '../data/constitution';

const totalArticles = CONSTITUTION_DATA.flatMap(c => c.articles || []).length;

export default function Profile() {
  const { user, signOut }                       = useAuth();
  const { bookmarks }                           = useBookmarks();
  const { quizScores, readArticles, bestScore } = useProgress();
  const navigate                                = useNavigate();
  const [loggingOut, setLoggingOut]             = useState(false);
  const [darkMode,   setDarkMode]               = useState(false);
  const [fontSize,   setFontSize]               = useState('medium');
  const [notifs,     setNotifs]                 = useState(false);

  const displayName = user?.user_metadata?.full_name
    || user?.email?.split('@')[0]
    || 'Liberian Citizen';
  const email  = user?.email || '';
  const joined = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '';

  const avgScore = quizScores.length
    ? Math.round(quizScores.reduce((s, q) => s + Math.round((q.score / q.total) * 100), 0) / quizScores.length)
    : 0;

  const handleSignOut = async () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      setLoggingOut(true);
      await signOut();
      navigate('/login');
    }
  };

  const clearData = () => {
    if (window.confirm('Clear all local data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  
  React.useEffect(() => {
    document.documentElement.style.setProperty(
      '--bg', darkMode ? '#0D0D0D' : '#F5F5F0'
    );
    document.documentElement.style.setProperty(
      '--surface', darkMode ? '#1C1C1E' : '#FFFFFF'
    );
    document.documentElement.style.setProperty(
      '--text', darkMode ? '#F2F2F7' : '#1A1A1A'
    );
    document.documentElement.style.setProperty(
      '--border', darkMode ? '#3A3A3C' : '#E0E0E0'
    );
    document.documentElement.style.setProperty(
      '--text-secondary', darkMode ? '#AEAEB2' : '#555555'
    );
    document.documentElement.style.setProperty(
      '--text-muted', darkMode ? '#636366' : '#999999'
    );
  }, [darkMode]);


  React.useEffect(() => {
    const sizes = { small: '13px', medium: '15px', large: '17px' };
    document.documentElement.style.fontSize = sizes[fontSize];
  }, [fontSize]);

  return (
    <div className="page">
      {/* ── */}
      <div className="profile-hero">
        <div className="profile-avatar">
          {displayName.charAt(0).toUpperCase()}
        </div>
        <h1 className="profile-name">{displayName}</h1>
        <p className="profile-email">{email}</p>
        {joined && (
          <span className="badge badge-gold"> Member since {joined}</span>
        )}
      </div>

      {/* ──  */}
      <div className="grid-4" style={{ margin: '24px 0' }}>
        {[
          { label: 'Articles Read',  value: readArticles.length, icon: ' ', color: 'var(--primary)'   },
          { label: 'Bookmarks',      value: bookmarks.length,    icon: ' ', color: 'var(--secondary)' },
          { label: 'Best Score',     value: `${bestScore}%`,     icon: ' ', color: '#2E7D32'          },
          { label: 'Quizzes Taken',  value: quizScores.length,   icon: ' ', color: '#E65100'          },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>📖 Reading Progress</h3>
        <ProgressBar
          current={readArticles.length}
          total={totalArticles}
          label={`${readArticles.length} of ${totalArticles} articles read`}
        />
      </div>

      {/* ── */}
      {quizScores.length > 0 && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>🎓 Quiz History</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
            Average score: <strong style={{ color: 'var(--primary)' }}>{avgScore}%</strong>
          </p>
          <div className="quiz-history">
            {quizScores.slice(0, 5).map((s, i) => {
              const pct = Math.round((s.score / s.total) * 100);
              return (
                <div key={i} className="quiz-history-row">
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {new Date(s.date).toLocaleDateString()}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: pct >= 70 ? 'var(--success)' : 'var(--error)' }}>
                    {s.score}/{s.total} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="profile-grid">
        {/* ── */}
        <div className="card">
          <p className="section-title" style={{ marginTop: 0 }}>Appearance</p>

          <div className="setting-row">
            <div className="setting-left">
              <span>🌙</span>
              <span>Dark Mode</span>
            </div>
            <button
              className={`toggle ${darkMode ? 'on' : ''}`}
              onClick={() => setDarkMode(d => !d)}
            >
              <div className="toggle-thumb" />
            </button>
          </div>

          <div className="setting-row" style={{ alignItems: 'flex-start' }}>
            <div className="setting-left">
              <span> </span>
              <span>Text Size</span>
            </div>
            <div className="font-btns">
              {['small', 'medium', 'large'].map(s => (
                <button
                  key={s}
                  className={`font-btn ${fontSize === s ? 'active' : ''}`}
                  onClick={() => setFontSize(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── */}
        <div className="card">
          <p className="section-title" style={{ marginTop: 0 }}>Notifications</p>
          <div className="setting-row">
            <div className="setting-left">
              <span> </span>
              <span>Daily Civic Reminder</span>
            </div>
            <button
              className={`toggle ${notifs ? 'on' : ''}`}
              onClick={() => setNotifs(n => !n)}
            >
              <div className="toggle-thumb" />
            </button>
          </div>
        </div>

        {/* ── */}
        <div className="card">
          <p className="section-title" style={{ marginTop: 0 }}>Account</p>
          <div className="setting-row">
            <div className="setting-left">
              <span> </span>
              <span style={{ fontSize: 13, wordBreak: 'break-all' }}>{email}</span>
            </div>
            <span className="badge badge-success">✓ Verified</span>
          </div>
        </div>

        {/* ──  */}
        <div className="card">
          <p className="section-title" style={{ marginTop: 0 }}>Data</p>
          <button className="btn btn-outline btn-full" onClick={clearData}
            style={{ justifyContent: 'flex-start', gap: 8 }}>
            
          </button>
        </div>
      </div>

      {/* ──*/}
      <button
        className="btn btn-danger btn-full btn-lg"
        onClick={handleSignOut}
        disabled={loggingOut}
        style={{ marginTop: 24, fontSize: 16 }}
      >
        {loggingOut ? 'Signing out...' : ' Sign Out'}
      </button>

      {/* ──  */}
      <div style={{ textAlign: 'center', marginTop: 32, color: 'var(--text-muted)', fontSize: 12 }}>
        <p style={{ fontWeight: 700, marginBottom: 4 }}> Liberia Constitution App  v1.0.0</p>
        <p>Based on the 1986 Constitution of Liberia</p>
        <p>For civic education purposes only</p>
      </div>

      <style>{`
        .profile-hero {
          background: linear-gradient(135deg, var(--secondary), #001a4d);
          color: #fff;
          border-radius: var(--radius-xl);
          padding: 36px 24px;
          text-align: center;
          margin-bottom: 0;
        }
        .profile-avatar {
          width: 80px; height: 80px;
          border-radius: 50%;
          background: var(--gold);
          color: var(--secondary);
          font-size: 32px;
          font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 12px;
          border: 3px solid rgba(255,255,255,0.3);
        }
        .profile-name  { font-size: 22px; font-weight: 800; margin-bottom: 4px; }
        .profile-email { font-size: 13px; opacity: 0.75; margin-bottom: 10px; }
        .profile-grid  { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 24px; }
        .setting-row   { display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); }
        .setting-row:last-child { border-bottom: none; }
        .setting-left  { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; }
        .font-btns     { display: flex; gap: 4px; }
        .font-btn {
          padding: 5px 10px; border-radius: 8px;
          border: 1.5px solid var(--border);
          background: transparent; cursor: pointer;
          font-size: 11px; font-weight: 600;
          color: var(--text);
        }
        .font-btn.active { border-color: var(--primary); color: var(--primary); background: var(--primary-light); }
        .quiz-history { display: flex; flex-direction: column; gap: 6px; }
        .quiz-history-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid var(--border); }
        .quiz-history-row:last-child { border-bottom: none; }
        @media (max-width: 600px) {
          .profile-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}