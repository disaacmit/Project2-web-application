import React from 'react';

export default function ProgressBar({ current, total, label, color = 'var(--primary)' }) {
  const pct = total > 0 ? Math.min((current / total) * 100, 100) : 0;

  return (
    <div className="progress-wrap">
      {label && (
        <div className="progress-label-row">
          <span className="progress-label">{label}</span>
          <span className="progress-pct">{Math.round(pct)}%</span>
        </div>
      )}
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>

      <style>{`
        .progress-wrap        { width: 100%; }
        .progress-label-row   { display: flex; justify-content: space-between; margin-bottom: 6px; }
        .progress-label       { font-size: 13px; color: var(--text-secondary); }
        .progress-pct         { font-size: 12px; font-weight: 700; color: var(--text-muted); }
        .progress-track       { height: 8px; background: var(--border); border-radius: 4px; overflow: hidden; }
        .progress-fill        { height: 100%; border-radius: 4px; transition: width 0.4s ease; }
      `}</style>
    </div>
  );
}