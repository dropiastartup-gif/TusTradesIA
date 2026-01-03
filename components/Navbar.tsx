
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border-color h-20 flex items-center justify-center px-6">
      <div className="max-w-7xl w-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="bg-primary p-2 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-lg shadow-primary/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-2xl">data_exploration</span>
          </div>
          <span className="font-extrabold text-xl tracking-tighter">TusTrades <span className="text-primary">IA</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <a href="/#funcionalidades" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">Funcionalidades</a>
          <Link to="/pricing" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">Precios</Link>
          <Link to="/app" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">Estrategias</Link>
        </div>

        <Link to="/pricing" className="bg-primary hover:bg-primary-hover text-white px-7 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-primary/25 hover:scale-105 active:scale-95">
          Comenzar Gratis
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
