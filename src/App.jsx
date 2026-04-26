import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BookmarkProvider }      from './context/BookmarkContext';
import { ProgressProvider }      from './context/ProgressContext';
import Navbar        from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home          from './pages/Home';
import Constitution  from './pages/Constitution';
import ArticleDetail from './pages/ArticleDetail';
import TagDetail     from './pages/TagDetail';
import Search        from './pages/Search';
import Bookmarks     from './pages/Bookmarks';
import Quiz          from './pages/Quiz';
import QuizResult    from './pages/QuizResult';
import Amendments    from './pages/Amendments';
import Scenarios     from './pages/Scenarios';
import Profile       from './pages/Profile';
import Login         from './pages/Login';
import Signup        from './pages/Signup';


function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login"  element={<Login />}  />
        <Route path="/signup" element={<Signup />} />
        <Route path="*"       element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  
  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/"              element={<Home />}         />
          <Route path="/constitution"  element={<Constitution />} />
          <Route path="/article/:id"   element={<ArticleDetail />}/>
          <Route path="/tag/:tag"      element={<TagDetail />}    />
          <Route path="/search"        element={<Search />}       />
          <Route path="/bookmarks"     element={<Bookmarks />}    />
          <Route path="/quiz"          element={<Quiz />}         />
          <Route path="/quiz/result"   element={<QuizResult />}   />
          <Route path="/amendments"    element={<Amendments />}   />
          <Route path="/scenarios"     element={<Scenarios />}    />
          <Route path="/profile"       element={<Profile />}      />
          <Route path="*"              element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BookmarkProvider>
        <ProgressProvider>
          <AppRoutes />
        </ProgressProvider>
      </BookmarkProvider>
    </AuthProvider>
  );
}
