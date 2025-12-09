import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BotpressChat from './components/BotpressChat';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import FarmHelpPage from './pages/FarmHelpPage';
import CropPlannerPage from './pages/CropPlannerPage';
import ViewFarmsPage from './pages/ViewFarmsPage';
import ExpertsPage from './pages/ExpertsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import SettingsPage from './pages/SettingsPage';
import './App.css';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('vriddhi_token');
  return token ? children : <Navigate to="/login" replace />;
};

const AppContent = () => {
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem('vriddhi_token');
  const noHeaderFooterRoutes = ['/login', '/signup'];
  const showHeaderFooter = !noHeaderFooterRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {showHeaderFooter && <Header />}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/farm-help" element={<ProtectedRoute><FarmHelpPage /></ProtectedRoute>} />
          <Route path="/crop-planner" element={<ProtectedRoute><CropPlannerPage /></ProtectedRoute>} />
          <Route path="/view-farms" element={<ProtectedRoute><ViewFarmsPage /></ProtectedRoute>} />
          <Route path="/experts" element={<ProtectedRoute><ExpertsPage /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
        </Routes>
      </main>
      {isAuthenticated && <BotpressChat />}
      {showHeaderFooter && <Footer />}
    </div>
  );
};

function App() {
  return <AppContent />;
}

export default App;