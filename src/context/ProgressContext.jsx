import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const ProgressContext = createContext();

export function ProgressProvider({ children }) {
  const [quizScores,   setQuizScores]   = useState([]);
  const [readArticles, setReadArticles] = useState([]);
  const { user }                        = useAuth();

  useEffect(() => {
    const r = localStorage.getItem('readArticles');
    if (r) setReadArticles(JSON.parse(r));

    if (user) loadScoresFromCloud();
    else {
      const s = localStorage.getItem('quizScores');
      if (s) setQuizScores(JSON.parse(s));
    }
  }, [user]);

  const loadScoresFromCloud = async () => {
    try {
      const { data, error } = await supabase
        .from('quiz_scores')
        .select('*')
        .eq('user_id', user.id)
        .order('played_at', { ascending: false })
        .limit(20);
      if (error) throw error;
      const scores = data.map(r => ({ score: r.score, total: r.total, date: r.played_at }));
      setQuizScores(scores);
      localStorage.setItem('quizScores', JSON.stringify(scores));
    } catch {
      const s = localStorage.getItem('quizScores');
      if (s) setQuizScores(JSON.parse(s));
    }
  };

  const saveScore = async (score, total) => {
    const entry   = { score, total, date: new Date().toISOString() };
    const updated = [entry, ...quizScores].slice(0, 20);
    setQuizScores(updated);
    localStorage.setItem('quizScores', JSON.stringify(updated));
    if (user) {
      await supabase.from('quiz_scores').insert({
        user_id: user.id, score, total, played_at: entry.date,
      });
    }
  };

  const markRead = (articleId) => {
    if (readArticles.includes(articleId)) return;
    const updated = [...readArticles, articleId];
    setReadArticles(updated);
    localStorage.setItem('readArticles', JSON.stringify(updated));
  };

  const bestScore = quizScores.length
    ? Math.max(...quizScores.map(s => Math.round((s.score / s.total) * 100)))
    : 0;

  return (
    <ProgressContext.Provider value={{ quizScores, readArticles, saveScore, markRead, bestScore }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);