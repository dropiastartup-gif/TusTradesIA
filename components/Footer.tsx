
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-bg-dark border-t border-border-color py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">candlestick_chart</span>
            <span className="font-bold text-lg">TusTrades IA</span>
          </div>
          
          <div className="flex gap-8 text-sm text-text-muted">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Soporte</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
          
          <div className="text-sm text-text-muted">
            © 2023 TusTrades Inc.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
