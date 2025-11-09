import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { AdminPanel } from './components/AdminPanel';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'admin'>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');

  const handleAuthSuccess = (role: 'user' | 'admin' = 'user') => {
    setIsAuthenticated(true);
    setUserRole(role);
    setIsAuthModalOpen(false);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('user');
    setCurrentPage('home');
  };

  const openAuthModal = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  if (currentPage === 'admin' && userRole === 'admin') {
    return <AdminPanel onBack={() => setCurrentPage('dashboard')} />;
  }

  if (currentPage === 'dashboard' && isAuthenticated) {
    return (
      <Dashboard 
        onLogout={handleLogout} 
        userRole={userRole}
        onAdminPanel={() => setCurrentPage('admin')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        isAuthenticated={isAuthenticated}
        onLogin={() => openAuthModal('login')}
        onRegister={() => openAuthModal('register')}
        onLogout={handleLogout}
        onDashboard={() => setCurrentPage('dashboard')}
      />
      <Hero onGetStarted={() => openAuthModal('register')} />
      <Features />
      <Footer />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        mode={authMode}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        onSwitchMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
      />
    </div>
  );
}

export default App;