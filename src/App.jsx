import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import ProjectList from './pages/ProjectList';
import ProjectDetail from './pages/ProjectDetail';
import DPRForm from './pages/DPRForm';
import ReportHistory from './pages/ReportHistory';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-accent border-t-transparent animate-spin font-mono text-accent text-[10px] tracking-widest flex items-center justify-center">
         AUTHENTICATING...
      </div>
    </div>
  );
  
  if (!user) return <Navigate to="/login" replace />;
  
  return children;
};

import Lenis from 'lenis';

const AnimatedRoutes = () => {
  const location = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-bg-primary text-text-primary">
      {user && !['/', '/login'].includes(location.pathname) && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/projects" 
            element={
              <ProtectedRoute>
                <ProjectList />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/project/:id" 
            element={
              <ProtectedRoute>
                <ProjectDetail />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dpr" 
            element={
              <ProtectedRoute>
                <DPRForm />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/history" 
            element={
              <ProtectedRoute>
                <ReportHistory />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </AnimatePresence>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            className: 'font-data text-xs tracking-widest bg-bg-secondary text-text-primary border border-border',
            style: {
              background: '#1E1E1E',
              color: '#F2EFE8',
            }
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

