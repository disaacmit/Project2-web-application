import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useBookmarks } from '../context/BookmarkContext';
import { useProgress }  from '../context/ProgressContext';
import { CONSTITUTION_DATA } from '../data/constitution';


const allArticles = [
  CONSTITUTION_DATA.find(c => c.type === 'preamble'),
  ...CONSTITUTION_DATA.flatMap(c => c.articles || []),
];

export default function ArticleDetail() {
  const { id }                           = useParams();
  const navigate                         = useNavigate();
  const [showSummary, setShowSummary]    = useState(false);
  const [speaking,    setSpeaking]       = useState(false);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { markRead }                     = useProgress();

  const article    = allArticles.find(a => a?.id === id);
  const bookmarked = article ? isBookmarked(article.id) : false;

  useEffect(() => {
    if (article) markRead(article.id);
   
    return () => window.speechSynthesis?.cancel();
  }, [id]);

  if (!article) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="icon"> </div>
          <h3>Article Not Found</h3>
          <p>This article doesn't exist or has been moved.</p>
          <Link to="/constitution" className="btn btn-primary"> Back to Constitution</Link>
        </div>
      </div>
    );
  }

  
  const handleSpeak = () => {
    if (!window.speechSynthesis) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = showSummary ? article.summary : article.content;
    const utt  = new SpeechSynthesisUtterance(text);
    utt.rate   = 0.9;
    utt.onend  = () => setSpeaking(false);
    window.speechSynthesis.speak(utt);
    setSpeaking(true);
  };

  return (
    <div className="page">

      {/* ── */}
      <div className="breadcrumb">
        <Link to="/constitution">Constitution</Link>
        <span>›</span>
        <span>{article.chapter || 'Preamble'}</span>
        {article.number && (
          <>
            <span>› </span>
            <span>Article {article.number}</span>
          </>
        )}
      </div>

      {/* ── */}
      <div className="article-detail-hero">
        {article.number && (
          <span className="badge badge-primary" style={{ marginBottom: 10, display: 'inline-block' }}>
            Article {article.number}
          </span>
        )}
        <h1 className="article-detail-title">{article.title || 'Preamble'}</h1>
        {article.chapter && (
          <p className="article-detail-chapter">{article.chapter}</p>
        )}
      </div>

      {/* ──  */}
      <div className="article-toolbar">
        <button
          className={`tool-btn ${speaking ? 'tool-btn-active' : ''}`}
          onClick={handleSpeak}
          title="Listen to this article"
        >
          {speaking ? ' Stop' : ' Listen'}
        </button>
        <button
          className={`tool-btn ${bookmarked ? 'tool-btn-bookmarked' : ''}`}
          onClick={() => toggleBookmark(article)}
          title={bookmarked ? 'Remove bookmark' : 'Bookmark this article'}
        >
          {bookmarked ? ' Saved' : ' Save'}
        </button>
        <button
          className={`tool-btn ${showSummary ? 'tool-btn-active' : ''}`}
          onClick={() => setShowSummary(s => !s)}
          title="Toggle plain language summary"
        >
           {showSummary ? 'Full Text' : 'Summary'}
        </button>
        <button className="tool-btn" onClick={() => navigate(-1)}>
        
        </button>
      </div>

      {/* ── */}
      {showSummary ? (
        <div className="article-summary-box">
          <div className="article-summary-header">
            <span> </span>
            <strong>Plain Language Summary</strong>
          </div>
          <p className="article-body-text">{article.summary}</p>
        </div>
      ) : (
        <div className="article-text-box">
          <p className="article-body-text">{article.content}</p>
        </div>
      )}

      {/* ── */}
      <button
        className="toggle-hint"
        onClick={() => setShowSummary(s => !s)}
      >
        {showSummary ? '  Show full legal text' : '  Show simplified summary'}
      </button>

      {/* ──  */}
      {article.tags?.length > 0 && (
        <div className="article-tags-section">
          <p className="article-tags-label">  Topics covered in this article:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {article.tags.map(tag => (
              <Link key={tag} to={`/tag/${encodeURIComponent(tag)}`} className="tag">
                🏷 {tag}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ──  */}
      <div className="article-nav">
        <Link to="/constitution" className="btn btn-outline">
           All Articles
        </Link>
        <Link to="/search" className="btn btn-outline">
       
        </Link>
        <Link to="/quiz" className="btn btn-primary">
      
        </Link>
      </div>

      <style>{`
        .breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: var(--text-muted);
          margin-bottom: 16px; flex-wrap: wrap;
        }
        .breadcrumb a { color: var(--secondary); text-decoration: none; font-weight: 600; }
        .breadcrumb a:hover { text-decoration: underline; }
        .article-detail-hero  { margin-bottom: 20px; }
        .article-detail-title { font-size: 24px; font-weight: 800; color: var(--text); line-height: 1.3; margin-bottom: 6px; }
        .article-detail-chapter { font-size: 13px; color: var(--secondary); font-weight: 600; }
        .article-toolbar {
          display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;
          padding: 12px; background: var(--surface);
          border-radius: var(--radius-md); border: 1px solid var(--border);
        }
        .tool-btn {
          padding: 8px 14px; border-radius: var(--radius-sm);
          border: 1.5px solid var(--border); background: var(--bg);
          font-size: 13px; font-weight: 600; color: var(--text);
          cursor: pointer; transition: all 0.15s;
        }
        .tool-btn:hover          { border-color: var(--secondary); color: var(--secondary); }
        .tool-btn-active         { background: var(--primary); color: #fff; border-color: var(--primary); }
        .tool-btn-bookmarked     { background: #FFF9E6; color: #B8860B; border-color: var(--gold); }
        .article-text-box {
          background: var(--surface); border-radius: var(--radius-lg);
          padding: 24px; border-left: 4px solid var(--primary);
          box-shadow: var(--shadow-sm); margin-bottom: 16px;
        }
        .article-summary-box {
          background: var(--warning-light); border-radius: var(--radius-lg);
          padding: 20px; border-left: 4px solid var(--warning);
          margin-bottom: 16px;
        }
        .article-summary-header { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; font-size: 13px; color: var(--warning); }
        .article-body-text { font-size: 16px; line-height: 1.8; color: var(--text); }
        .toggle-hint {
          display: block; width: 100%; text-align: center;
          padding: 10px; background: none; border: none;
          color: var(--text-muted); font-size: 13px; cursor: pointer;
          margin-bottom: 20px;
        }
        .toggle-hint:hover { color: var(--secondary); text-decoration: underline; }
        .article-tags-section { margin-bottom: 24px; }
        .article-tags-label   { font-size: 13px; font-weight: 600; color: var(--text-muted); margin-bottom: 10px; }
        .article-nav { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px; }
      `}</style>
    </div>
  );
}