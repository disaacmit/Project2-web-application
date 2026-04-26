import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookmarks } from '../context/BookmarkContext';

export default function ArticleCard({ article }) {
  const navigate                         = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked                       = isBookmarked(article.id);

  const handleTagClick = (e, tag) => {
    e.stopPropagation();
    navigate(`/tag/${encodeURIComponent(tag)}`);
  };

  return (
    <div
      className="article-card"
      onClick={() => navigate(`/article/${article.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/article/${article.id}`)}
    >
      {/* Header */}
      <div className="article-card-header">
        <span className="badge badge-primary">Art. {article.number}</span>
        <button
          className={`bookmark-btn ${bookmarked ? 'bookmarked' : ''}`}
          onClick={e => { e.stopPropagation(); toggleBookmark(article); }}
          aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
          title={bookmarked ? 'Remove bookmark' : 'Save article'}
        >
          {bookmarked ? '' : ''}
        </button>
      </div>

      {/* Title */}
      <h3 className="article-card-title">{article.title}</h3>

      {/* Summary */}
      <p className="article-card-summary">{article.summary}</p>

      {/* Tags */}
      <div className="article-card-tags">
        {article.tags?.slice(0, 3).map(tag => (
          <span
            key={tag}
            className="tag"
            onClick={e => handleTagClick(e, tag)}
          >
            🏷 {tag}
          </span>
        ))}
      </div>

      <style>{`
        .article-card {
          background: var(--surface);
          border-radius: var(--radius-lg);
          padding: 18px;
          border: 1.5px solid var(--border);
          cursor: pointer;
          transition: box-shadow 0.2s, border-color 0.2s, transform 0.1s;
        }
        .article-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--secondary);
          transform: translateY(-1px);
        }
        .article-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .article-card-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 6px;
          line-height: 1.4;
        }
        .article-card-summary {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .article-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .bookmark-btn {
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
          padding: 4px;
          border-radius: 6px;
          transition: transform 0.15s;
          line-height: 1;
        }
        .bookmark-btn:hover    { transform: scale(1.2); }
        .bookmark-btn.bookmarked { filter: drop-shadow(0 0 3px gold); }
      `}</style>
    </div>
  );
}