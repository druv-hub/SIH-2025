import React from 'react';
import { Routes, Route } from 'react-router-dom';
import TopNavigationBar from './components/TopNavigationBar';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import FarmDetailPage from './pages/FarmDetailPage';
import ExpertDirectoryPage from './pages/ExpertDirectoryPage';
import ChatbotWidget from './components/ChatbotWidget';
import ExpertChatPage from './pages/ExpertChatPage';
import AddFarmPage from './pages/AddFarmPage';
import NotFoundPage from './pages/NotFoundPage';
import FeaturesPage from './pages/FeaturesPage';
import { useTranslation } from "react-i18next";
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <TopNavigationBar />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/add-farm" element={<AddFarmPage />} />
          <Route path="/farm/:id" element={<FarmDetailPage />} />
          <Route path="/experts" element={<ExpertDirectoryPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/chat/expert/:id" element={<ExpertChatPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <ChatbotWidget />
      <Footer />
    </div>
  );
}

export default App;
