import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function QuizResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score = 0, total = 10, answers = [] } = location.state || {};
  const pct = Math.round((score / total) * 100);

  const emoji   = pct >= 80 ? ' ' : pct >= 60 ? ' ' : pct >= 40 ? ' ' : ' ';
  const message = pct >= 80 ? 'Excellent! You know your Constitution!'
    : pct >= 60 ? 'Good job! Keep studying.'
    : pct >= 40 ? 'Keep reading the Constitution.'
    : "Don't give up — every Liberian can learn their rights!";

  const color = pct >= 80 ? 'var(--success)'
    : pct >= 60 ? 'var(--warning)'
    : 'var(--error)';

  return (
    <div className="page">
      {/* ──  */}
      <div className="result-hero" style={{ '--rc': color }}>
        <span className="result-emoji">{emoji}</span>
        <div className="result-score" style={{ color }}>{score}/{total}</div>
        <div className="result-pct"   style={{ color }}>{pct}%</div>
        <p className="result-msg">{message}</p>
      </div>

      {/* ──  */}
      <div className="card" style={{ margin: '20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>Your Score</span>
          <span style={{ fontSize: 14, fontWeight: 700, color }}>{pct}%</span>
        </div>
        <div style={{ height: 12, background: 'var(--border)', borderRadius: 6, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 6, transition: 'width 0.6s ease' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>0%</span><span>50%</span><span>100%</span>
        </div>
      </div>

      {/* ──  */}
      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>
         Review Your Answers
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
        {answers.map((a, i) => (
          <div
            key={i}
            className="review-row"
            style={{ background: a.correct ? 'var(--success-light)' : 'var(--error-light)',
                     borderLeft: `4px solid ${a.correct ? 'var(--success)' : 'var(--error)'}` }}
          >
            <span style={{ fontSize: 18 }}>{a.correct ? ' ' : ' '}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>
                {a.question.question}
              </p>
              <p style={{ fontSize: 12, color: 'var(--secondary)', fontWeight: 600 }}>
                 {a.question.article}
              </p>
              {!a.correct && (
                <p style={{ fontSize: 12, color: 'var(--success)', marginTop: 2 }}>
                  ✓ Correct: {a.question.options[a.question.correct]}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ──  */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          className="btn btn-primary btn-full btn-lg"
          onClick={() => navigate('/quiz')}
        >
           Try Again
        </button>
        <Link to="/constitution" className="btn btn-outline btn-full btn-lg">
          Read the Constitution
        </Link>
        <Link to="/scenarios" className="btn btn-outline btn-full">
          Try Civic Scenarios
        </Link>
      </div>

      <style>{`
        .result-hero {
          background: var(--surface); border-radius: var(--radius-xl);
          padding: 36px 24px; text-align: center;
          box-shadow: var(--shadow-sm); border: 1px solid var(--border);
          margin-bottom: 0;
        }
        .result-emoji { font-size: 64px; display: block; margin-bottom: 10px; }
        .result-score { font-size: 48px; font-weight: 900; line-height: 1; }
        .result-pct   { font-size: 22px; font-weight: 700; margin-bottom: 12px; }
        .result-msg   { font-size: 16px; color: var(--text-secondary); line-height: 1.5; }
        .review-row {
          display: flex; align-items: flex-start; gap: 12px;
          padding: 14px 16px; border-radius: var(--radius-md);
        }
      `}</style>
    </div>
  );
}