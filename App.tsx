
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';
import AppPage from './pages/AppPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/app" element={<AppPage />} />
        {/* Redirección por defecto para evitar pantallas en blanco */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
