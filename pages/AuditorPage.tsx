
import React from 'react';
import { Link } from 'react-router-dom';

const AuditorPage: React.FC = () => {
  return (
    <div className="bg-background-dark min-h-screen text-white font-display">
      <header className="h-20 border-b border-surface-highlight flex items-center px-8 md:px-16 justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">candlestick_chart</span>
          <span className="font-bold text-lg">TusTrades IA</span>
        </Link>
        <Link to="/app" className="bg-primary px-6 py-2 rounded-full font-bold text-sm shadow-glow">Empezar</Link>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-highlight border border-white/5 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-medium">Nuevo: Integración con Metatrader 5</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">Optimiza tu estrategia con IA.</h1>
          <p className="text-text-secondary text-lg mb-8 max-w-lg">
            El primer auditor de trading para LATAM con diario por voz, monitor de reglas de Prop Firms y reportes fiscales automáticos.
          </p>
          <Link to="/app" className="bg-primary px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2 shadow-glow">
            Comienza tu Prueba Gratuita <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>

        <div className="relative flex justify-center">
          <div className="w-[320px] h-[640px] bg-black rounded-[3rem] border-4 border-gray-800 shadow-2xl overflow-hidden p-6 relative transform -rotate-2 hover:rotate-0 transition-all">
             <div className="flex flex-col h-full bg-surface-dark rounded-2xl p-4">
                <div className="mb-6 flex justify-between">
                  <span className="text-xs text-text-secondary font-bold">TusTrades</span>
                  <span className="material-symbols-outlined text-text-secondary">settings</span>
                </div>
                <div className="bg-surface-highlight p-6 rounded-2xl text-center mb-6">
                  <div className="text-xs text-text-secondary mb-2">Discipline Score</div>
                  <div className="text-4xl font-black text-primary">85</div>
                </div>
                <div className="bg-surface-highlight p-4 rounded-2xl flex-1">
                  <div className="flex gap-2 items-center mb-4">
                    <span className="material-symbols-outlined text-red-500">mic</span>
                    <span className="text-sm font-bold">Diario de Voz</span>
                  </div>
                  <div className="h-10 flex items-center justify-center gap-1">
                    <div className="w-1 bg-primary h-8 wave-bar"></div>
                    <div className="w-1 bg-primary h-4 wave-bar"></div>
                    <div className="w-1 bg-primary h-6 wave-bar"></div>
                    <div className="w-1 bg-primary h-2 wave-bar"></div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuditorPage;
