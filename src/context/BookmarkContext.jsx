import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading,   setLoading]   = useState(false);
  const { user }                  = useAuth();

  useEffect(() => {
    if (user) loadFromCloud();
    else      loadFromLocal();
  }, [user]);

  const loadFromCloud = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', user.id)
        .order('saved_at', { ascending: false });
      if (error) throw error;
      const articles = data.map(r => ({ ...r.article_data, savedAt: r.saved_at, dbId: r.id }));
      setBookmarks(articles);
      localStorage.setItem('bookmarks', JSON.stringify(articles));
    } catch {
      loadFromLocal();
    } finally {
      setLoading(false);
    }
  };

  const loadFromLocal = () => {
    const saved = localStorage.getItem('bookmarks');
    if (saved) setBookmarks(JSON.parse(saved));
  };

  const toggleBookmark = async (article) => {
    const exists = bookmarks.find(b => b.id === article.id);
    if (exists) {
      const updated = bookmarks.filter(b => b.id !== article.id);
      setBookmarks(updated);
      localStorage.setItem('bookmarks', JSON.stringify(updated));
      if (user) {
        await supabase.from('bookmarks').delete()
          .eq('user_id', user.id).eq('article_id', article.id);
      }
    } else {
      const nb = { ...article, savedAt: new Date().toISOString() };
      const updated = [nb, ...bookmarks];
      setBookmarks(updated);
      localStorage.setItem('bookmarks', JSON.stringify(updated));
      if (user) {
        await supabase.from('bookmarks').insert({
          user_id: user.id, article_id: article.id,
          article_data: article, saved_at: nb.savedAt,
        });
      }
    }
  };

  const isBookmarked = (id) => bookmarks.some(b => b.id === id);
  const refresh      = ()   => { if (user) loadFromCloud(); };

  return (
    <BookmarkContext.Provider value={{ bookmarks, loading, toggleBookmark, isBookmarked, refresh }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export const useBookmarks = () => useContext(BookmarkContext);