import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBookmarks } from '../context/BookmarkContext';
import { useAuth }      from '../context/AuthContext';
import ArticleCard      from '../components/ArticleCard';

export default function Bookmarks() {
  const { bookmarks, loading, refresh } = useBookmarks();
  const { user }                        = useAuth();

  if (loading) {
    return (
      <div className="page">
        <div className="loading-screen" style={{ height: 300 }}>
          <div className="spinner" />
          <p>Loading your bookmarks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-hero">
        <h1> Your Bookmarks</h1>
        <p>Articles you've saved for quick reference</p>
      </div>

      {/* ── */}
      {bookmarks.length > 0 && (
        <div className="bookmarks-header">
          <div>
            <span style={{ fontSize: 15, fontWeight: 700 }}>
              {bookmarks.length} saved article{bookmarks.length !== 1 ? 's' : ''}
            </span>
            {user && (
              <div className="sync-badge">
                
              </div>
            )}
          </div>
          <button className="btn btn-outline" onClick={refresh}>
         
          </button>
        </div>
      )}

      {/* ── */}
      {bookmarks.length === 0 ? (
        <div className="empty-state">
          <div className="icon"> </div>
          <h3>No Bookmarks Yet</h3>
          <p>
           
            {user && ' Your bookmarks sync across all your devices!'}
          </p>
          {user && (
            <div className="alert alert-info" style={{ maxWidth: 360, margin: '0 auto 16px' }}>
           
            </div>
          )}
          <Link to="/constitution" className="btn btn-primary btn-lg">
            
          </Link>
        </div>
      ) : (
        <div className="bookmarks-grid">
          {bookmarks.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      <style>{`
        .bookmarks-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          margin-bottom: 16px; gap: 12px;
        }
        .sync-badge {
          font-size: 12px; color: var(--success); margin-top: 4px; font-weight: 500;
        }
        .bookmarks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 12px;
        }
        @media (max-width: 480px) {
          .bookmarks-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}