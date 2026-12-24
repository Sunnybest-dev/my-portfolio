import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './lib/firebase';
import Navbar from '../component/Navbar';
import Preloader from '../component/Preloader';
import SEO from '../component/SEO';
import SinglePage from '../pages/SinglePage';
import Resume from '../pages/Resume';
import XPage from '../pages/XPage';
import AdminLogin from '../pages/AdminLogin';
import AdminDashboard from '../pages/AdminDashboard';
import AdminMessages from '../pages/AdminMessages';
import AdminAnalytics from '../pages/AdminAnalytics';
import TestSupabase from '../pages/TestSupabase';

function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isTest = location.pathname === '/test';

  useEffect(() => {
    if (!isAdmin && !isTest) {
      addDoc(collection(db, 'site_analytics'), {
        page_path: location.pathname,
        referrer: document.referrer || null,
        user_agent: navigator.userAgent,
        visited_at: serverTimestamp(),
      }).catch(() => {});
    }
  }, [location.pathname]);

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/messages" element={<AdminMessages />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Routes>
    );
  }

  if (isTest) {
    return (
      <Routes>
        <Route path="/test" element={<TestSupabase />} />
      </Routes>
    );
  }

  if (showPreloader) {
    return <Preloader onComplete={() => setShowPreloader(false)} />;
  }

  return (
    <>
      <SEO />
      <Navbar />
      <Routes>
        <Route path="/*" element={<SinglePage />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/x" element={<XPage />} />
      </Routes>
    </>
  );
}

export default App;
