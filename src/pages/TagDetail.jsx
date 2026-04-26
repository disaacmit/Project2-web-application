import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { TAGS_DATA } from '../data/tagsData';
import { CONSTITUTION_DATA } from '../data/constitution';


const allArticles = CONSTITUTION_DATA.flatMap(c => c.articles || []);

export default function TagDetail() {
  const { tag }              = useParams();
  const navigate             = useNavigate();
  const [showSummary, setShowSummary] = useState(false);
  const decodedTag           = decodeURIComponent(tag);
  const tagData              = TAGS_DATA[decodedTag.toLowerCase()];

 
  const relatedArticles = allArticles.filter(a =>
    a.tags?.some(t => t.toLowerCase() === decodedTag.toLowerCase())
  );

  if (!tagData) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="icon"> </div>
          <h3>Topic Not Found</h3>
          <p>No content found for the tag "<strong>{decodedTag}</strong>".</p>
          <Link to="/constitution" className="btn btn-primary"> Back to Constitution </Link>
        </div>
      </div>
    );
  }

  const handleSpeak = () => {
    if (!window.speechSynthesis) return;
    const text = showSummary ? tagData.summary : tagData.content;
    const utt  = new SpeechSynthesisUtterance(text);
    utt.rate   = 0.9;
    window.speechSynthesis.speak(utt);
  };

  return (
    <div className="page">

      {/* ──  */}
      <div className="breadcrumb">
        <Link to="/constitution">Constitution</Link>
        <span>›</span>
        <span>Topic</span>
        <span>›</span>
        <span>{tagData.title}</span>
      </div>

      {/* ──  */}
      <div className="tag-hero">
        <div>
          <div className="tag-hero-label"> Topic</div>
          <h1 className="tag-hero-title">{tagData.title}</h1>
        </div>
        <span className="tag badge badge-gold" style={{ fontSize: 14, padding: '6px 14px' }}>
          🏷 {decodedTag}
        </span>
      </div>

      {/* ──*/}
      <div className="article-toolbar">
        <button
          className={`tool-btn ${!showSummary ? 'tool-btn-active' : ''}`}
          onClick={() => setShowSummary(false)}
        >
        
        </button>
        <button
          className={`tool-btn ${showSummary ? 'tool-btn-active' : ''}`}
          onClick={() => setShowSummary(true)}
        >
        
        </button>
        <button className="tool-btn" onClick={handleSpeak}>
          
        </button>
        <button className="tool-btn" onClick={() => navigate(-1)}>
           Back
        </button>
      </div>

      {/* ──  */}
      {showSummary ? (
        <div className="article-summary-box">
          <div className="article-summary-header">
            <span> </span>
            <strong>Plain Language Summary</strong>
          </div>
          <p className="article-body-text">{tagData.summary}</p>
        </div>
      ) : (
        <div className="article-text-box">
          <p className="article-body-text">{tagData.content}</p>
        </div>
      )}

      {/* ── */}
      {relatedArticles.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>
             Articles tagged with "{decodedTag}"
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400, marginLeft: 8 }}>
              ({relatedArticles.length} found)
            </span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {relatedArticles.map(article => (
              <Link
                key={article.id}
                to={`/article/${article.id}`}
                className="related-article"
              >
                <div>
                  <span className="badge badge-primary" style={{ marginBottom: 4, display: 'inline-block' }}>
                    Art. {article.number}
                  </span>
                  <div className="related-title">{article.title}</div>
                  <div className="related-summary">{article.summary}</div>
                </div>
                <span style={{ color: 'var(--text-muted)', flexShrink: 0, fontSize: 18 }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* ──  */}
      <div className="article-nav">
        <Link to="/constitution" className="btn btn-outline"> Constitution</Link>
        <Link to="/search"       className="btn btn-outline">  Search</Link>
      </div>

      <style>{`
        .breadcrumb {
          display: flex; align-items: center; gap: 6px;
          font-size: 13px; color: var(--text-muted);
          margin-bottom: 16px; flex-wrap: wrap;
        }
        .breadcrumb a { color: var(--secondary); text-decoration: none; font-weight: 600; }
        .breadcrumb a:hover { text-decoration: underline; }
        .tag-hero {
          display: flex; align-items: flex-start; justify-content: space-between;
          background: linear-gradient(135deg, var(--secondary), #001a4d);
          border-radius: var(--radius-xl); padding: 24px 28px;
          color: #fff; margin-bottom: 20px; gap: 16px; flex-wrap: wrap;
        }
        .tag-hero-label { font-size: 12px; color: rgba(255,255,255,0.6); margin-bottom: 6px; }
        .tag-hero-title { font-size: 26px; font-weight: 800; }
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
        .tool-btn:hover      { border-color: var(--secondary); color: var(--secondary); }
        .tool-btn-active     { background: var(--primary); color: #fff; border-color: var(--primary); }
        .article-text-box {
          background: var(--surface); border-radius: var(--radius-lg);
          padding: 24px; border-left: 4px solid var(--primary);
          box-shadow: var(--shadow-sm); margin-bottom: 16px;
        }
        .article-summary-box {
          background: var(--warning-light); border-radius: var(--radius-lg);
          padding: 20px; border-left: 4px solid var(--warning); margin-bottom: 16px;
        }
        .article-summary-header { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; font-size: 13px; color: var(--warning); }
        .article-body-text  { font-size: 16px; line-height: 1.8; color: var(--text); }
        .related-article {
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          background: var(--surface); border-radius: var(--radius-md);
          padding: 16px; text-decoration: none;
          border: 1px solid var(--border); transition: border-color 0.15s, box-shadow 0.15s;
        }
        .related-article:hover { border-color: var(--primary); box-shadow: var(--shadow-sm); }
        .related-title   { font-size: 14px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
        .related-summary { font-size: 13px; color: var(--text-secondary); line-height: 1.5; }
        .article-nav { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px; }
      `}</style>
    </div>
  );
}