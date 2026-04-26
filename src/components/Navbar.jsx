import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { to: '/',             label: ' Home'        },
  { to: '/constitution', label: ' Read'        },
  { to: '/search',       label: ' Search'      },
  { to: '/bookmarks',    label: ' Bookmarks'   },
  { to: '/quiz',         label: ' Quiz'        },
  { to: '/amendments',   label: ' Amendments'  },
  { to: '/scenarios',    label: ' Scenarios'   },
];

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate          = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      await signOut();
      navigate('/login');
    }
  };

  const displayName = user?.user_metadata?.full_name
    || user?.email?.split('@')[0]
    || 'User';

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          {/* ── */}
          <NavLink to="/" className="navbar-brand">
            🇱🇷 <span>Liberia Constitution</span>
          </NavLink>

          {/* ── */}
          <div className="navbar-links">
            {NAV_LINKS.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          {/* ── */}
          <div className="navbar-user">
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `nav-avatar ${isActive ? 'nav-avatar-active' : ''}`
              }
            >
              {displayName.charAt(0).toUpperCase()}
            </NavLink>
            <button className="btn btn-danger btn-sm" onClick={handleSignOut}>
              Sign Out
            </button>
          </div>

          {/* ── */}
          <button
            className="navbar-hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* ──  */}
        {menuOpen && (
          <div className="navbar-mobile" onClick={() => setMenuOpen(false)}>
            {NAV_LINKS.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `nav-mobile-link ${isActive ? 'nav-mobile-link-active' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/profile" className="nav-mobile-link">
              👤 Profile
            </NavLink>
            <button className="nav-mobile-signout" onClick={handleSignOut}>
               Sign Out
            </button>
          </div>
        )}
      </nav>

      {/* ──  */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          background: var(--secondary);
          box-shadow: 0 2px 12px rgba(0,0,0,0.2);
          height: var(--navbar-height);
        }
        .navbar-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 16px;
          height: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 800;
          color: #fff;
          text-decoration: none;
          white-space: nowrap;
          margin-right: 8px;
        }
        .navbar-brand span { color: var(--gold); }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
          overflow-x: auto;
        }
        .nav-link {
          padding: 6px 10px;
          border-radius: var(--radius-sm);
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,255,255,0.75);
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.15s, color 0.15s;
        }
        .nav-link:hover      { background: rgba(255,255,255,0.1); color: #fff; }
        .nav-link-active     { background: rgba(255,255,255,0.15); color: var(--gold) !important; }
        .navbar-user         { display: flex; align-items: center; gap: 8px; margin-left: 8px; }
        .nav-avatar {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: var(--gold);
          color: var(--secondary);
          font-weight: 800;
          font-size: 14px;
          display: flex; align-items: center; justify-content: center;
          text-decoration: none;
          border: 2px solid transparent;
          transition: border-color 0.15s;
        }
        .nav-avatar:hover, .nav-avatar-active { border-color: #fff; }
        .btn-sm { padding: 6px 12px; font-size: 12px; }
        .navbar-hamburger {
          display: none;
          background: none;
          border: none;
          color: #fff;
          font-size: 22px;
          cursor: pointer;
          padding: 4px;
          margin-left: auto;
        }
        .navbar-mobile {
          background: var(--secondary);
          border-top: 1px solid rgba(255,255,255,0.1);
          padding: 8px 16px 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .nav-mobile-link {
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.8);
          text-decoration: none;
        }
        .nav-mobile-link:hover, .nav-mobile-link-active { 
          background: rgba(255,255,255,0.1); 
          color: var(--gold); 
        }
        .nav-mobile-signout {
          margin-top: 8px;
          padding: 10px 12px;
          background: var(--error-light);
          color: var(--error);
          border: none;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          text-align: left;
        }
        @media (max-width: 768px) {
          .navbar        { height: auto; min-height: var(--navbar-height); }
          .navbar-links  { display: none; }
          .navbar-user   { display: none; }
          .navbar-hamburger { display: block; }
          .app-main      { padding-top: var(--navbar-height); }
        }
      `}</style>
    </>
  );
}