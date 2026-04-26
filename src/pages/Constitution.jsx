import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONSTITUTION_DATA } from '../data/constitution';
import ArticleCard from '../components/ArticleCard';

export default function Constitution() {
  const [expandedChapter, setExpandedChapter] = useState('chapter1');

  const chapters  = CONSTITUTION_DATA.filter(c => c.type === 'chapter');
  const preamble  = CONSTITUTION_DATA.find(c => c.type === 'preamble');

  return (
    <div className="page">
      <div className="page-hero">
        <h1> Constitution of Liberia</h1>
        <p>The 1986 Constitution — 7 Chapters · {
          chapters.reduce((t, c) => t + c.articles.length, 0)
        } Articles</p>
      </div>

      {/* ──  */}
      <Link to="/article/preamble" className="preamble-banner">
        <div>
          <div className="preamble-label"> Preamble</div>
          <p className="preamble-text">{preamble?.content?.slice(0, 160)}...</p>
        </div>
        <span className="preamble-arrow">→</span>
      </Link>

      {/* ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {chapters.map(chapter => {
          const isOpen = expandedChapter === chapter.id;
          return (
            <div key={chapter.id} className="chapter-block">
              {/* Chapter Header */}
              <button
                className="chapter-header"
                onClick={() => setExpandedChapter(isOpen ? null : chapter.id)}
              >
                <div>
                  <div className="chapter-title">{chapter.title}</div>
                  <div className="chapter-meta">
                    {chapter.articles.length} article{chapter.articles.length !== 1 ? 's' : ''}
                  </div>
                </div>
                <span className="chapter-chevron">{isOpen ? '▲' : '▼'}</span>
              </button>

              {/* Articles */}
              {isOpen && (
                <div className="chapter-articles">
                  {chapter.articles.map(article => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .preamble-banner {
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          background: var(--secondary); color: #fff;
          border-radius: var(--radius-lg); padding: 16px 20px;
          text-decoration: none; margin-bottom: 20px;
          transition: opacity 0.2s;
        }
        .preamble-banner:hover { opacity: 0.9; }
        .preamble-label { font-size: 12px; font-weight: 700; color: var(--gold); margin-bottom: 4px; }
        .preamble-text  { font-size: 13px; color: rgba(255,255,255,0.8); line-height: 1.5; }
        .preamble-arrow { font-size: 20px; color: var(--gold); flex-shrink: 0; }
        .chapter-block  { border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border); }
        .chapter-header {
          width: 100%; display: flex; align-items: center; justify-content: space-between;
          padding: 14px 18px; background: var(--surface);
          border: none; cursor: pointer; text-align: left;
          transition: background 0.15s;
        }
        .chapter-header:hover { background: var(--bg); }
        .chapter-title  { font-size: 14px; font-weight: 700; color: var(--secondary); }
        .chapter-meta   { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
        .chapter-chevron { font-size: 12px; color: var(--text-muted); flex-shrink: 0; }
        .chapter-articles {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 12px;
          padding: 12px;
          background: var(--bg);
          border-top: 1px solid var(--border);
        }
        @media (max-width: 480px) {
          .chapter-articles { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}