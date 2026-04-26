import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUIZ_DATA }   from '../data/quizData';
import { useProgress } from '../context/ProgressContext';
import ProgressBar     from '../components/ProgressBar';

export default function Quiz() {
  const [started,    setStarted]    = useState(false);
  const [currentQ,   setCurrentQ]   = useState(0);
  const [selected,   setSelected]   = useState(null);
  const [score,      setScore]      = useState(0);
  const [answers,    setAnswers]    = useState([]);
  const [difficulty, setDifficulty] = useState('all');
  const [shake,      setShake]      = useState(false);
  const navigate                    = useNavigate();
  const { saveScore }               = useProgress();

  const questions = difficulty === 'all'
    ? QUIZ_DATA
    : QUIZ_DATA.filter(q => q.difficulty === difficulty);

  const q = questions[currentQ];

  const handleAnswer = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === q.correct;
    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    const newScore = correct ? score + 1 : score;
    if (correct) setScore(newScore);
    setAnswers(a => [...a, { question: q, selected: idx, correct }]);
  };

  const handleNext = async () => {
    if (currentQ + 1 >= questions.length) {
      const finalScore = answers.filter(a => a.correct).length + (selected === q.correct ? 1 : 0);
      await saveScore(finalScore, questions.length);
      navigate('/quiz/result', {
        state: { score: finalScore, total: questions.length, answers: [...answers] },
      });
    } else {
      setCurrentQ(c => c + 1);
      setSelected(null);
    }
  };

  const diffCounts = {
    all:    QUIZ_DATA.length,
    easy:   QUIZ_DATA.filter(q => q.difficulty === 'easy').length,
    medium: QUIZ_DATA.filter(q => q.difficulty === 'medium').length,
    hard:   QUIZ_DATA.filter(q => q.difficulty === 'hard').length,
  };

  
  if (!started) {
    return (
      <div className="page">
        <div className="page-hero">
          <h1> Civic Knowledge Quiz</h1>
          <p>Test your knowledge of Liberia's 1986 Constitution</p>
        </div>

        <div className="quiz-lobby">
          <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>
            Choose Difficulty
          </h2>
          <div className="diff-grid">
            {Object.entries(diffCounts).map(([key, count]) => (
              <button
                key={key}
                className={`diff-btn ${difficulty === key ? 'active' : ''}`}
                onClick={() => setDifficulty(key)}
              >
                <span className="diff-icon">
                  {key === 'all' ? ' ' : key === 'easy' ? ' ' : key === 'medium' ? ' ' : ' '}
                </span>
                <span className="diff-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <span className="diff-count">{count} questions</span>
              </button>
            ))}
          </div>

          <button
            className="btn btn-primary btn-full btn-lg"
            style={{ marginTop: 24 }}
            onClick={() => setStarted(true)}
          >
            
          </button>

          <button
            className="btn btn-outline btn-full"
            style={{ marginTop: 10 }}
            onClick={() => navigate('/scenarios')}
          >
            
          </button>
        </div>

        <style>{`
          .quiz-lobby { background: var(--surface); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-sm); }
          .diff-grid  { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
          .diff-btn {
            display: flex; flex-direction: column; align-items: center; gap: 4px;
            padding: 16px 12px; border-radius: var(--radius-md);
            border: 2px solid var(--border); background: var(--bg);
            cursor: pointer; transition: all 0.15s;
          }
          .diff-btn:hover { border-color: var(--primary); }
          .diff-btn.active { border-color: var(--primary); background: var(--primary-light); }
          .diff-icon  { font-size: 22px; }
          .diff-label { font-size: 14px; font-weight: 700; color: var(--text); }
          .diff-count { font-size: 12px; color: var(--text-muted); }
        `}</style>
      </div>
    );
  }

  
  return (
    <div className="page">
      {/* Header */}
      <div className="quiz-top">
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>
          Q {currentQ + 1} of {questions.length}
        </span>
        <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>
          Score: {score}
        </span>
      </div>

      <ProgressBar
        current={currentQ + (selected !== null ? 1 : 0)}
        total={questions.length}
      />

      {/*  */}
      <div className={`question-card ${shake ? 'shake' : ''}`}>
        <span className={`badge badge-${q.difficulty === 'easy' ? 'success' : q.difficulty === 'medium' ? 'gold' : 'error'}`}
          style={{ marginBottom: 12, display: 'inline-block' }}>
          {q.difficulty.toUpperCase()}
        </span>
        <p className="question-text">{q.question}</p>
      </div>

      {/* Options */}
      <div className="options-list">
        {q.options.map((opt, idx) => {
          let cls = 'option';
          if (selected !== null) {
            if (idx === q.correct)          cls += ' option-correct';
            else if (idx === selected)      cls += ' option-wrong';
          }
          return (
            <button
              key={idx}
              className={cls}
              onClick={() => handleAnswer(idx)}
              disabled={selected !== null}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="option-text">{opt}</span>
              {selected !== null && idx === q.correct && <span> </span>}
              {selected === idx && idx !== q.correct && <span> </span>}
            </button>
          );
        })}
      </div>

      {/* */}
      {selected !== null && (
        <div className="explanation-box">
          <p className="explanation-title">
            {selected === q.correct ? ' Correct!' : '  Not quite'}
          </p>
          <p className="explanation-text">{q.explanation}</p>
          <p className="explanation-ref">  {q.article}</p>
          <button
            className="btn btn-primary btn-full btn-lg"
            style={{ marginTop: 14 }}
            onClick={handleNext}
          >
            {currentQ + 1 >= questions.length ? '  See Results' : 'Next Question →'}
          </button>
        </div>
      )}

      <style>{`
        .quiz-top   { display: flex; justify-content: space-between; margin-bottom: 10px; }
        .question-card {
          background: var(--surface); border-radius: var(--radius-lg);
          padding: 24px; margin: 16px 0;
          box-shadow: var(--shadow-sm); border: 1px solid var(--border);
          transition: transform 0.1s;
        }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25%      { transform: translateX(-8px); }
          75%      { transform: translateX(8px); }
        }
        .shake { animation: shake 0.4s ease; }
        .question-text { font-size: 18px; font-weight: 700; line-height: 1.5; color: var(--text); }
        .options-list  { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
        .option {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 16px; border-radius: var(--radius-md);
          border: 2px solid var(--border); background: var(--surface);
          cursor: pointer; text-align: left; transition: all 0.15s;
          font-size: 15px;
        }
        .option:hover:not(:disabled) { border-color: var(--secondary); background: var(--secondary-light); }
        .option:disabled  { cursor: default; }
        .option-correct   { border-color: var(--success) !important; background: var(--success-light) !important; }
        .option-wrong     { border-color: var(--error)   !important; background: var(--error-light)   !important; }
        .option-letter {
          width: 30px; height: 30px; border-radius: 50%;
          background: var(--secondary-light); color: var(--secondary);
          font-weight: 700; font-size: 13px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .option-text { flex: 1; color: var(--text); font-weight: 500; }
        .explanation-box {
          background: var(--info-light); border-radius: var(--radius-lg);
          padding: 20px; border-left: 4px solid var(--info);
        }
        .explanation-title { font-size: 16px; font-weight: 700; margin-bottom: 8px; color: var(--text); }
        .explanation-text  { font-size: 14px; color: var(--text); line-height: 1.6; margin-bottom: 6px; }
        .explanation-ref   { font-size: 13px; color: var(--secondary); font-weight: 600; }
      `}</style>
    </div>
  );
}