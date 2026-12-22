import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CurrencyProvider } from './context/CurrencyContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServerManagementPage } from './pages/ServerManagementPage';
import { ServerMigrationPage } from './pages/ServerMigrationPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <CurrencyProvider>
      <BrowserRouter>
        <ScrollManager />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/VpsServers" element={<HomePage />} />
              <Route path="/ServerManagement" element={<ServerManagementPage />} />
              <Route path="/ServerMigration" element={<ServerMigrationPage />} />
              <Route path="/Contact" element={<ContactPage />} />
              <Route path="/Privacy" element={<LegalPage type="privacy" />} />
              <Route path="/Terms" element={<LegalPage type="terms" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CurrencyProvider>
  );
};

export default App;
