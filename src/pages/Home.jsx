import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth }      from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useProgress }  from '../context/ProgressContext';
import ProgressBar      from '../components/ProgressBar';
import { CONSTITUTION_DATA } from '../data/constitution';

const totalArticles = CONSTITUTION_DATA.flatMap(c => c.articles || []).length;

const FEATURES = [
  { icon: ' ', label: 'Read Constitution', to: '/constitution', color: '#BF0A30', desc: 'Browse all chapters and articles' },
  { icon: ' ', label: 'Search',            to: '/search',       color: '#1565C0', desc: 'Find articles by keyword'        },
  { icon: ' ', label: 'Bookmarks',         to: '/bookmarks',    color: '#E65100', desc: 'Your saved articles'             },
  { icon: ' ', label: 'Civic Quiz',        to: '/quiz',         color: '#2E7D32', desc: 'Test your knowledge'             },
  { icon: ' ', label: 'Amendments',        to: '/amendments',   color: '#6A1B9A', desc: 'Track constitutional changes'    },
  { icon: ' ', label: 'Scenarios',         to: '/scenarios',    color: '#00695C', desc: 'Real-world civic situations'     },
];

const DID_YOU_KNOW = [
  "Liberia adopted its current Constitution on January 6, 1986.",
  "Liberia is one of Africa's oldest republics, founded in 1847.",
  "The Liberian flag has 11 alternating red and white stripes representing the 11 signatories of the Declaration of Independence.",
  "The voting age in Liberia was lowered from 19 to 18 in 2020.",
  "Liberia's name comes from the Latin word 'liber', meaning free.",
  "The Constitution prohibits political parties based on ethnic or religious identity.",
];

export default function Home() {
  const { user }                                = useAuth();
  const { bookmarks }                           = useBookmarks();
  const { readArticles, bestScore, quizScores } = useProgress();

  const displayName = user?.user_metadata?.full_name
    || user?.email?.split('@')[0]
    || 'Citizen';

  const randomFact = DID_YOU_KNOW[Math.floor(Math.random() * DID_YOU_KNOW.length)];

  return (
    <div className="page">

      {/* ── */}
      <div className="home-hero">
        <div className="home-hero-content">
          <span className="home-flag">🇱🇷</span>
          <h1>Republic of Liberia</h1>
          <p className="home-subtitle">Constitution 1986</p>
          <p className="home-tagline">"The love of liberty brought us here"</p>
          <p className="home-welcome">Welcome back, <strong>{displayName}</strong> </p>
        </div>
      </div>

      {/* ──  */}
      <div className="grid-4" style={{ margin: '24px 0' }}>
        {[
          { n: readArticles.length, label: 'Articles Read',  icon: ' ', c: 'var(--primary)'   },
          { n: bookmarks.length,    label: 'Bookmarks',      icon: ' ', c: 'var(--secondary)' },
          { n: `${bestScore}%`,     label: 'Best Quiz Score',icon: ' ', c: '#2E7D32'          },
          { n: quizScores.length,   label: 'Quizzes Taken',  icon: ' ', c: '#E65100'          },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: s.c }}>{s.n}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>
          Your Reading Progress
        </h3>
        <ProgressBar
          current={readArticles.length}
          total={totalArticles}
          label={`${readArticles.length} of ${totalArticles} articles read`}
        />
        {readArticles.length === 0 && (
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 10 }}>
            Start reading to track your progress →{' '}
            <Link to="/constitution" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Browse the Constitution
            </Link>
          </p>
        )}
      </div>

      {/* ── */}
      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Quick Access</h2>
      <div className="features-grid">
        {FEATURES.map((f, i) => (
          <Link key={i} to={f.to} className="feature-card" style={{ '--fc': f.color }}>
            <div className="feature-icon" style={{ background: f.color + '20' }}>
              {f.icon}
            </div>
            <div>
              <div className="feature-label">{f.label}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* ── */}
      <div className="alert alert-warning" style={{ marginTop: 24 }}>
        <span style={{ fontSize: 20 }}> </span>
        <div>
          <strong>Did You Know?</strong>
          <p style={{ marginTop: 4 }}>{randomFact}</p>
        </div>
      </div>

      {/* ── */}
      <h2 style={{ fontSize: 16, fontWeight: 700, margin: '24px 0 12px' }}>
        Constitution Chapters
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {CONSTITUTION_DATA.filter(c => c.type === 'chapter').map(chapter => (
          <Link
            key={chapter.id}
            to="/constitution"
            className="chapter-preview"
          >
            <div>
              <div className="chapter-preview-title">{chapter.title}</div>
              <div className="chapter-preview-count">
                {chapter.articles.length} article{chapter.articles.length !== 1 ? 's' : ''}
              </div>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>→</span>
          </Link>
        ))}
      </div>

      <style>{`
        .home-hero {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          border-radius: var(--radius-xl);
          padding: 40px 32px;
          text-align: center;
          color: #fff;
          margin-bottom: 0;
        }
        .home-flag       { font-size: 52px; display: block; margin-bottom: 10px; }
        .home-hero h1    { font-size: 28px; font-weight: 900; margin-bottom: 4px; }
        .home-subtitle   { font-size: 14px; opacity: 0.8; margin-bottom: 4px; }
        .home-tagline    { font-size: 13px; color: var(--gold); font-style: italic; margin-bottom: 12px; }
        .home-welcome    { font-size: 14px; opacity: 0.9; }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .feature-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--surface);
          border-radius: var(--radius-md);
          padding: 14px;
          border-left: 3px solid var(--fc);
          text-decoration: none;
          transition: box-shadow 0.2s, transform 0.1s;
          border-top: 1px solid var(--border);
          border-right: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .feature-card:hover { box-shadow: var(--shadow-md); transform: translateY(-1px); }
        .feature-icon  { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
        .feature-label { font-size: 13px; font-weight: 700; color: var(--text); }
        .feature-desc  { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
        .chapter-preview {
          display: flex; align-items: center; justify-content: space-between;
          background: var(--surface); border-radius: var(--radius-md);
          padding: 14px 16px; text-decoration: none;
          border: 1px solid var(--border);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .chapter-preview:hover { border-color: var(--secondary); box-shadow: var(--shadow-sm); }
        .chapter-preview-title { font-size: 14px; font-weight: 600; color: var(--secondary); }
        .chapter-preview-count { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
        @media (max-width: 600px) {
          .features-grid { grid-template-columns: 1fr 1fr; }
          .home-hero     { padding: 28px 16px; }
          .home-hero h1  { font-size: 22px; }
        }
      `}</style>
    </div>
  );
}