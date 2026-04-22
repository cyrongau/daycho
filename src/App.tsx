import React, { useMemo } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { UserRole, Tier } from './types';
import { AuthProvider, useAuth } from './contexts/AuthProvider';
import { ToastProvider } from './components/common/ToastContext';
import KidDashboard from './pages/KidDashboard';
import ParentDashboard from './pages/ParentDashboard';
import TutorDashboard from './pages/TutorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import AuthPages from './pages/AuthPages';

import MobileLayout from './components/layout/MobileLayout';

const AppContent: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const themeClasses = useMemo(() => {
    if (!user || user.role !== UserRole.CHILD) return 'font-student';
    switch (user.tier) {
      case Tier.TIER1: return 'font-display tier-1';
      case Tier.TIER2: return 'font-adventure tier-2';
      case Tier.TIER3: return 'font-student tier-3';
      default: return 'font-student';
    }
  }, [user]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${themeClasses}`}>
      <MobileLayout>
        {/* Desktop Nav - Hide on Mobile via CSS (assuming Navbar has responsive classes) */}
        {user && <div className="hidden md:block">
          <Navbar user={user} setActiveModule={(m) => {
            const basePath = user.role === UserRole.CHILD ? '/kid' : `/${user.role.toLowerCase()}`;
            if (m === 'HOME') navigate(basePath);
            else navigate(`${basePath}/${m.toLowerCase()}`);
          }} />
        </div>}

        <main className="transition-all duration-500">
          <Routes>
            <Route path="/" element={!user ? <AuthPages /> : <Navigate to={user.role === UserRole.CHILD ? '/kid' : `/${user.role.toLowerCase()}`} />} />
            <Route path="/kid/*" element={user && user.role === UserRole.CHILD ? <KidDashboard user={user} /> : <Navigate to="/" />} />
            <Route path="/parent/*" element={user && user.role === UserRole.PARENT ? <ParentDashboard user={user} /> : <Navigate to="/" />} />
            <Route path="/tutor/*" element={user && user.role === UserRole.TUTOR ? <TutorDashboard user={user} /> : <Navigate to="/" />} />
            <Route path="/admin/*" element={user && user.role === UserRole.ADMIN ? <AdminDashboard user={user} /> : <Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </MobileLayout>
    </div>
  );
};

const App: React.FC = () => (
  <BrowserRouter>
    <ToastProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ToastProvider>
  </BrowserRouter>
);

export default App;
