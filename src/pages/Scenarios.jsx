import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SCENARIOS_DATA } from '../data/scenarios';

export default function Scenarios() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected,   setSelected]   = useState(null);
  const [completed,  setCompleted]  = useState([]);
  const scenario = SCENARIOS_DATA[currentIdx];

  const handleSelect = (opt) => {
    if (selected) return;
    setSelected(opt);
  };

  const handleNext = () => {
    setCompleted(c => [...c, { scenario, selected }]);
    if (currentIdx + 1 < SCENARIOS_DATA.length) {
      setCurrentIdx(i => i + 1);
      setSelected(null);
    }
  };

  const isFinished = completed.length === SCENARIOS_DATA.length;
  const correct    = completed.filter(c => c.selected?.correct).length;

  if (isFinished) {
    return (
      <div className="page">
        <div className="page-hero">
          <h1>  Scenarios Complete!</h1>
          <p>You completed all {SCENARIOS_DATA.length} civic scenarios</p>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>
            {correct === SCENARIOS_DATA.length ? ' ' : ' '}
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>
            {correct}/{SCENARIOS_DATA.length} Correct
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
            {correct === SCENARIOS_DATA.length
              ? 'Perfect! You understand all the scenarios.'
              : 'Good effort! Review the Constitution to improve.'}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary btn-lg"
              onClick={() => { setCurrentIdx(0); setSelected(null); setCompleted([]); }}
            >
                Try Again
            </button>
            <Link to="/constitution" className="btn btn-outline btn-lg">
                Read Constitution
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-hero">
        <h1>  Civic Scenarios</h1>
        <p>What would you do? Apply your constitutional knowledge to real situations</p>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span className="badge badge-secondary">
          Scenario {currentIdx + 1} of {SCENARIOS_DATA.length}
        </span>
        <span className="badge badge-success">
            {completed.filter(c => c.selected?.correct).length} correct
        </span>
      </div>

      {/* Scenario Card */}
      <div className="scenario-card">
        <h2 className="scenario-title">{scenario.title}</h2>
        <div className="scenario-box">
          <p className="scenario-text">{scenario.scenario}</p>
        </div>

        <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>
          What is the correct answer?
        </p>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {scenario.options.map(opt => {
            let cls = 'scenario-option';
            if (selected) {
              if (opt.correct)              cls += ' scenario-correct';
              else if (selected.id === opt.id) cls += ' scenario-wrong';
            }
            return (
              <button
                key={opt.id}
                className={cls}
                onClick={() => handleSelect(opt)}
                disabled={!!selected}
              >
                <span className="scenario-opt-text">{opt.text}</span>
                {selected && opt.correct          && <span> </span>}
                {selected?.id === opt.id && !opt.correct && <span> </span>}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {selected && (
          <div className="scenario-explanation">
            <p className="explanation-title">
              {selected.correct ? ' Correct!' : '  Here\'s the Answer:'}
            </p>
            <p className="explanation-text">{scenario.explanation}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {scenario.articles.map(a => (
                <span key={a} className="badge badge-secondary">{a}</span>
              ))}
            </div>
            <button
              className="btn btn-primary btn-full btn-lg"
              style={{ marginTop: 16 }}
              onClick={handleNext}
            >
              {currentIdx + 1 < SCENARIOS_DATA.length ? 'Next Scenario →' : '✓ Finish'}
            </button>
          </div>
        )}
      </div>

      <style>{`
        .scenario-card   { background: var(--surface); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-sm); border: 1px solid var(--border); }
        .scenario-title  { font-size: 20px; font-weight: 800; color: var(--text); margin-bottom: 16px; }
        .scenario-box    { background: var(--info-light); border-radius: var(--radius-md); padding: 16px; border-left: 4px solid var(--info); margin-bottom: 20px; }
        .scenario-text   { font-size: 15px; color: var(--text); line-height: 1.7; }
        .scenario-option {
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          padding: 14px 16px; border-radius: var(--radius-md);
          border: 2px solid var(--border); background: var(--bg);
          cursor: pointer; text-align: left; font-size: 14px; transition: all 0.15s;
        }
        .scenario-option:hover:not(:disabled) { border-color: var(--secondary); background: var(--secondary-light); }
        .scenario-option:disabled { cursor: default; }
        .scenario-correct { border-color: var(--success) !important; background: var(--success-light) !important; }
        .scenario-wrong   { border-color: var(--error)   !important; background: var(--error-light)   !important; }
        .scenario-opt-text { flex: 1; color: var(--text); font-weight: 500; line-height: 1.5; }
        .scenario-explanation {
          background: var(--info-light); border-radius: var(--radius-md);
          padding: 18px; border-left: 4px solid var(--info);
        }
        .explanation-title { font-size: 15px; font-weight: 700; color: var(--text); margin-bottom: 8px; }
        .explanation-text  { font-size: 14px; color: var(--text); line-height: 1.6; }
      `}</style>
    </div>
  );
}