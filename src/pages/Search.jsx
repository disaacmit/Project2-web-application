import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { CONSTITUTION_DATA } from '../data/constitution';
import ArticleCard from '../components/ArticleCard';

const allArticles = CONSTITUTION_DATA.flatMap(c => c.articles || []);
const allChapters = CONSTITUTION_DATA.filter(c => c.type === 'chapter').map(c => c.title);

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query,         setQuery]        = useState(searchParams.get('q') || '');
  const [activeChapter, setActiveChapter]= useState(null);
  const navigate                         = useNavigate();

  
  useEffect(() => {
    if (query) setSearchParams({ q: query });
    else       setSearchParams({});
  }, [query]);

  const results = useMemo(() => {
    let filtered = allArticles;
    if (activeChapter) filtered = filtered.filter(a => a.chapter === activeChapter);
    if (query.trim().length > 1) {
      const q = query.toLowerCase();
      filtered = filtered.filter(a =>
        a.title.toLowerCase().includes(q)   ||
        a.content.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags?.some(t => t.toLowerCase().includes(q))
      );
    }
    return filtered;
  }, [query, activeChapter]);

  return (
    <div className="page">
      <div className="page-hero">
        <h1>  Search the Constitution</h1>
        <p>Find articles by keyword, topic, or chapter</p>
      </div>

      {/* ──  */}
      <div className="search-bar">
        <span className="search-icon"> </span>
        <input
          type="text"
          className="search-input"
          placeholder='Try "freedom", "voting", "president", "arrest"...'
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoFocus
        />
        {query && (
          <button className="search-clear" onClick={() => setQuery('')}>✕</button>
        )}
      </div>

      {/* ── */}
      <div className="filter-row">
        <button
          className={`filter-chip ${!activeChapter ? 'active' : ''}`}
          onClick={() => setActiveChapter(null)}
        >
        
        </button>
        {allChapters.map(ch => (
          <button
            key={ch}
            className={`filter-chip ${activeChapter === ch ? 'active' : ''}`}
            onClick={() => setActiveChapter(activeChapter === ch ? null : ch)}
          >
            {ch.replace('Chapter ', 'Ch.')}
          </button>
        ))}
      </div>

      {/* ── */}
      <p className="results-count">
        {results.length} result{results.length !== 1 ? 's' : ''}
        {query ? ` for "${query}"` : ''}
        {activeChapter ? ` in ${activeChapter}` : ''}
      </p>

      {/* ──  */}
      {results.length === 0 ? (
        <div className="empty-state">
          <div className="icon"> </div>
          <h3>No articles found</h3>
          <p>Try different keywords or clear the chapter filter.</p>
          <button className="btn btn-outline" onClick={() => { setQuery(''); setActiveChapter(null); }}>
            Clear Search
          </button>
        </div>
      ) : (
        <div className="search-results">
          {results.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      <style>{`
        .search-bar {
          display: flex; align-items: center; gap: 12px;
          background: var(--surface); border-radius: var(--radius-lg);
          padding: 14px 18px; border: 2px solid var(--border);
          margin-bottom: 16px; box-shadow: var(--shadow-sm);
          transition: border-color 0.2s;
        }
        .search-bar:focus-within { border-color: var(--secondary); }
        .search-icon  { font-size: 18px; flex-shrink: 0; }
        .search-input {
          flex: 1; border: none; outline: none;
          font-size: 16px; color: var(--text); background: transparent;
        }
        .search-input::placeholder { color: var(--text-muted); }
        .search-clear {
          background: none; border: none; cursor: pointer;
          font-size: 16px; color: var(--text-muted); padding: 4px;
          border-radius: 50%; transition: background 0.15s;
        }
        .search-clear:hover { background: var(--bg); }
        .filter-row {
          display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;
        }
        .filter-chip {
          padding: 6px 14px; border-radius: 20px;
          border: 1.5px solid var(--border); background: var(--surface);
          font-size: 12px; font-weight: 600; color: var(--text);
          cursor: pointer; transition: all 0.15s; white-space: nowrap;
        }
        .filter-chip:hover { border-color: var(--secondary); color: var(--secondary); }
        .filter-chip.active { background: var(--primary); color: #fff; border-color: var(--primary); }
        .results-count {
          font-size: 13px; color: var(--text-muted); margin-bottom: 16px;
        }
        .search-results {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 12px;
        }
        @media (max-width: 480px) {
          .search-results { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}