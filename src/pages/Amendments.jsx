import React from 'react';
import { AMENDMENTS_DATA } from '../data/amendments';

export default function Amendments() {
  return (
    <div className="page">
      <div className="page-hero">
        <h1>  Amendment Tracker</h1>
        <p>Track how the Constitution has changed over time</p>
      </div>

      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
        Constitutional amendments require a proposal, two-thirds approval by the Legislature,
        and ratification by public referendum. Below are the recorded amendments.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {AMENDMENTS_DATA.map(amd => (
          <div key={amd.id} className="amendment-card">
            {/* Header */}
            <div className="amendment-header">
              <div className="amendment-year">{amd.year}</div>
              <div>
                <h3 className="amendment-title">{amd.title}</h3>
                <p className="amendment-article">{amd.article}</p>
              </div>
              <span className={`badge ${amd.status === 'Ratified' ? 'badge-success' : 'badge-gold'}`}>
                {amd.status}
              </span>
            </div>

            {/* Comparison */}
            <div className="amendment-compare">
              <div className="amendment-old">
                <div className="compare-label"> Old Text</div>
                <p className="compare-text">{amd.oldText}</p>
              </div>
              <div className="amendment-arrow">↓</div>
              <div className="amendment-new">
                <div className="compare-label">  New Text</div>
                <p className="compare-text">{amd.newText}</p>
              </div>
            </div>

            {/* Summary */}
            <p className="amendment-summary">{amd.summary}</p>
          </div>
        ))}
      </div>

      <style>{`
        .amendment-card {
          background: var(--surface); border-radius: var(--radius-xl);
          padding: 24px; box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
        }
        .amendment-header {
          display: flex; align-items: flex-start; gap: 16px;
          margin-bottom: 20px; flex-wrap: wrap;
        }
        .amendment-year {
          background: var(--primary); color: #fff;
          font-size: 15px; font-weight: 800;
          padding: 8px 14px; border-radius: var(--radius-md);
          flex-shrink: 0;
        }
        .amendment-title   { font-size: 16px; font-weight: 700; color: var(--text); }
        .amendment-article { font-size: 13px; color: var(--secondary); font-weight: 600; margin-top: 2px; }
        .amendment-compare { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        .amendment-old  { background: var(--error-light);   border-radius: var(--radius-md); padding: 14px; border-left: 3px solid var(--error); }
        .amendment-new  { background: var(--success-light); border-radius: var(--radius-md); padding: 14px; border-left: 3px solid var(--success); }
        .amendment-arrow { text-align: center; font-size: 18px; color: var(--text-muted); }
        .compare-label  { font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
        .compare-text   { font-size: 14px; color: var(--text); line-height: 1.6; }
        .amendment-summary { font-size: 13px; color: var(--text-secondary); font-style: italic; line-height: 1.6; border-top: 1px solid var(--border); padding-top: 12px; }
      `}</style>
    </div>
  );
}