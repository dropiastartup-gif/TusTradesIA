
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const [step, setStep] = useState(0); 
  const [displayText, setDisplayText] = useState("");
  const fullTranscription = "Entré en largo en EURUSD en 1.0850, el precio barrió liquidez del bajo de Londres. Me siento tranquilo.";

  // Animación acelerada: 2 segundos por paso para mayor fluidez
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2000); 
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (step === 1) {
      let i = 0;
      setDisplayText("");
      const typeTimer = setInterval(() => {
        setDisplayText(fullTranscription.slice(0, i));
        i++;
        if (i > fullTranscription.length) clearInterval(typeTimer);
      }, 15);
      return () => clearInterval(typeTimer);
    }
  }, [step]);

  return (
    <div className="bg-bg-dark scroll-smooth overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 min-h-screen flex items-center">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none -z-10"></div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <span className="material-symbols-outlined text-primary text-sm animate-pulse">auto_awesome</span>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Tecnología Gemini 3.0</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black leading-[1.05] tracking-tight">
              Tu Trading, <br />
              <span className="blue-gradient">Auditado por IA</span>
            </h1>
            <p className="text-xl text-text-muted max-w-lg leading-relaxed font-medium">
              Transforma tus audios en una bitácora profesional. Deja que nuestra inteligencia artificial audite cada ejecución y proteja tu rentabilidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/pricing" className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-black text-lg shadow-2xl shadow-primary/30 transition-all hover:scale-105 text-center">
                Comenzar Prueba Gratis
              </Link>
              <button className="bg-surface-light border border-border-color px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-border-color transition-all active:scale-95">
                <span className="material-symbols-outlined">play_circle</span>
                Ver Demo
              </button>
            </div>
          </div>

          {/* Celular con Animación Acelerada */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-[300px] h-[600px] bg-[#050505] rounded-[3.5rem] border-[10px] border-[#1a1c22] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#1a1c22] rounded-b-3xl z-30"></div>
              <div className="flex-1 bg-surface-light m-1.5 rounded-[2.8rem] overflow-hidden flex flex-col p-5 relative">
                <div className="flex justify-between items-center mb-6 pt-4 px-2">
                  <span className="text-[11px] font-black tracking-tight">TusTrades IA</span>
                  <div className="flex gap-1.5 items-center">
                    <div className="size-1.5 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-bold">LIVE</span>
                  </div>
                </div>

                {step === 0 && (
                  <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-300">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-150 animate-pulse"></div>
                      <div className="size-24 rounded-full bg-primary flex items-center justify-center shadow-2xl relative z-10">
                        <span className="material-symbols-outlined text-white text-4xl">mic</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-black text-white mb-2 uppercase">Grabando Audio...</div>
                      <div className="flex gap-1.5 items-end justify-center h-12">
                        {[0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 1.0, 0.6].map((h, i) => (
                          <div key={i} className="w-1.5 bg-primary rounded-full animate-wave" style={{ height: `${h * 100}%`, animationDelay: `${i * 100}ms` }}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="flex-1 flex flex-col animate-in fade-in duration-300">
                    <div className="bg-bg-dark rounded-2xl p-4 border border-border-color h-full">
                      <div className="flex items-center gap-2 mb-4">
                        <span className="material-symbols-outlined text-primary text-sm animate-spin">refresh</span>
                        <span className="text-[9px] font-black uppercase text-primary tracking-widest">Analizando...</span>
                      </div>
                      <p className="text-sm font-bold leading-relaxed italic text-white/90">
                        "{displayText}"
                      </p>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="flex-1 flex flex-col space-y-4 animate-in fade-in duration-300">
                    <div className="text-[10px] font-black text-text-muted uppercase tracking-widest">Información Extraída</div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-bg-dark border border-primary/20 p-3 rounded-xl">
                        <div className="text-[8px] text-text-muted font-bold">TICKER</div>
                        <div className="text-xs font-black text-primary">EURUSD</div>
                      </div>
                      <div className="bg-bg-dark border border-border-color p-3 rounded-xl">
                        <div className="text-[8px] text-text-muted font-bold">PRECIO</div>
                        <div className="text-xs font-black">1.0850</div>
                      </div>
                      <div className="bg-bg-dark border border-border-color p-3 rounded-xl">
                        <div className="text-[8px] text-text-muted font-bold">SET-UP</div>
                        <div className="text-xs font-black">L-Sweep</div>
                      </div>
                      <div className="bg-bg-dark border border-border-color p-3 rounded-xl">
                        <div className="text-[8px] text-text-muted font-bold">EMOCIÓN</div>
                        <div className="text-xs font-black">Calma</div>
                      </div>
                    </div>
                    <div className="bg-primary/10 border border-primary/20 p-3 rounded-xl flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-lg">psychology</span>
                      <div className="text-[10px] font-black uppercase">Disciplina Auditada</div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="flex-1 flex flex-col items-center justify-center space-y-6 animate-in zoom-in duration-300">
                    <div className="size-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
                      <span className="material-symbols-outlined text-white text-4xl">check</span>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-black">Trade Anotado</div>
                      <p className="text-[10px] text-text-muted">Actualizando Discipline Score</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Journal Section */}
      <section id="funcionalidades" className="py-32 px-6 border-t border-border-color">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <div className="text-primary text-xs font-bold uppercase tracking-widest">VOICE-TO-JOURNAL</div>
            <h2 className="text-5xl font-extrabold">Habla. No escribas. <br /> Tu diario de trading por voz.</h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              El 90% de los traders abandonan su diario por pereza. Nuestra IA convierte tus pensamientos en datos estructurados al instante.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: 'mic', title: 'Transcripción Automática', desc: 'Graba mientras operas. Nuestra IA transcribe tu nota y extrae tickers, precios y dirección.' },
              { icon: 'favorite', title: 'Sentiment Analysis', desc: 'Detectamos miedo, euforia o venganza en tu tono de voz antes de que afecte tu capital.' },
              { icon: 'bolt', title: 'Cero Fricción', desc: 'Diseñado para el calor del momento. Un clic para grabar, la IA organiza tu bitácora.' }
            ].map((feature, i) => (
              <div key={i} className="bg-surface border border-border-color p-8 rounded-3xl text-left hover:border-primary/50 transition-colors">
                <span className="material-symbols-outlined text-primary mb-4 text-3xl">{feature.icon}</span>
                <h4 className="font-bold text-xl mb-2">{feature.title}</h4>
                <p className="text-text-muted leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discipline Score - Círculo Corregido con viewBox y Padding */}
      <section className="py-32 px-6 bg-surface/30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
             <div className="text-primary text-xs font-bold uppercase tracking-widest">SHADOW BACKTESTING</div>
             <h2 className="text-5xl font-extrabold leading-tight">El Puntaje de Disciplina: <br /><span className="text-primary">Tu P&L miente, tu disciplina no.</span></h2>
             <p className="text-lg text-text-muted">Separamos el azar del proceso técnico. Mide si realmente estás siguiendo tu plan o si solo has tenido suerte.</p>
             <ul className="space-y-4">
                {[
                  'Separa tu resultado monetario de tu ejecución técnica.',
                  'Identifica tu "Behavioral Edge" oculto.',
                  'Auditoría automática de cada trade contra tu plan.'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-green-500">check_circle</span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
             </ul>
          </div>
          
          <div className="bg-surface border border-border-color p-12 rounded-4xl text-center space-y-12 shadow-2xl relative overflow-hidden">
             <div className="inline-block relative">
                <div className="p-4"> {/* Padding prevent clipping */}
                  <svg className="size-56 -rotate-90" viewBox="0 0 240 240">
                    <circle cx="120" cy="120" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-border-color" />
                    <circle cx="120" cy="120" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" strokeDasharray="628" strokeDashoffset="82" className="text-primary stroke-round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-7xl font-black">87</span>
                     <span className="text-[11px] font-black text-text-muted uppercase tracking-[0.2em]">Puntaje</span>
                  </div>
                </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-bg-dark border border-border-color p-6 rounded-3xl text-left">
                   <div className="text-[9px] text-text-muted mb-1 font-bold uppercase tracking-widest">P&L REAL</div>
                   <div className="text-2xl font-black">+$2,482</div>
                </div>
                <div className="bg-primary/10 border border-primary/20 p-6 rounded-3xl text-left">
                   <div className="text-[9px] text-primary mb-1 font-bold uppercase tracking-widest">P&L AJUSTADO</div>
                   <div className="text-2xl font-black text-primary">+$3,120</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Prop Firm Section - Actualizada (Eliminando Pre-Trade) */}
      <section className="py-32 px-6 border-t border-border-color">
         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
               <div className="bg-surface border border-border-color p-8 rounded-3xl space-y-6">
                  <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-4">
                     <span className="material-symbols-outlined text-red-500">warning</span>
                     <div>
                        <div className="text-xs font-bold text-red-500 uppercase">Alerta de Drawdown</div>
                        <div className="text-sm">Estás a 0.5% de violar la regla de pérdida diaria.</div>
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-text-muted font-bold uppercase tracking-tighter">Max Drawdown Total</span>
                        <span className="font-black">4.2% / <span className="text-red-500">10%</span></span>
                     </div>
                     <div className="h-2 bg-border-color rounded-full">
                        <div className="w-[42%] h-full bg-green-500 rounded-full"></div>
                     </div>
                  </div>
                  <div className="pt-6 border-t border-border-color flex justify-between items-center text-[10px] font-bold text-text-muted uppercase">
                     <span>FTMO Challenge - Cuenta 100k</span>
                     <div className="flex items-center gap-1 text-green-500">
                        <span className="size-2 rounded-full bg-green-500 animate-pulse"></span> MONITORING
                     </div>
                  </div>
               </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
               <div className="text-primary text-xs font-bold uppercase tracking-widest">MONITOR DE REGLAS</div>
               <h2 className="text-5xl font-extrabold leading-tight">Protege tu Cuenta de Fondeo. <br /><span className="text-orange-500">Reportes de Drawdown en tiempo real.</span></h2>
               <p className="text-lg text-text-muted leading-relaxed">Audita tus cuentas de fondeo automáticamente. Recibe reportes detallados sobre el estado de tu drawdown y reglas de riesgo tras cada operación cerrada.</p>
               <div className="flex flex-wrap gap-2">
                  {['FTMO', 'Topstep', 'Funding Pips', '+20 más'].map((p, i) => (
                    <span key={i} className="bg-surface-light border border-border-color px-4 py-2 rounded-lg text-[10px] font-black tracking-widest">{p}</span>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* LATAM Section - Restaurada */}
      <section className="py-32 px-6 bg-gradient-to-b from-bg-dark to-surface/30">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <div className="text-primary text-xs font-bold uppercase tracking-widest">LOCALIZACIÓN LATAM</div>
            <h2 className="text-5xl font-extrabold">Hecho para Traders Latinos</h2>
            <p className="text-text-muted max-w-2xl mx-auto text-lg">
              Reportes adaptados a tu realidad local. Olvídate del Excel y genera reportes fiscales listos para tu contador.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-surface border border-border-color p-10 rounded-4xl text-left space-y-6">
               <div className="flex gap-2">
                 <span className="size-8 bg-primary/20 rounded-lg flex items-center justify-center font-bold text-primary text-xs">MT5</span>
                 <span className="size-8 bg-primary/20 rounded-lg flex items-center justify-center font-bold text-primary text-xs">MT4</span>
               </div>
               <h3 className="text-2xl font-extrabold">Conexión Directa Nativa</h3>
               <p className="text-text-muted">Sincronización automática de historial sin necesidad de subir archivos .csv manualmente.</p>
               <Link to="/app" className="text-primary font-bold flex items-center gap-2 group">
                 Ver documentación <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
               </Link>
            </div>
            
            <div className="bg-surface border border-border-color p-10 rounded-4xl text-left space-y-6 relative overflow-hidden">
               <h3 className="text-2xl font-extrabold">Módulos Fiscales Listos</h3>
               <div className="grid grid-cols-2 gap-3">
                  {[
                    { c: 'México (SAT)', b: 'bg-green-600' },
                    { c: 'Colombia (DIAN)', b: 'bg-yellow-500' },
                    { c: 'Argentina (AFIP)', b: 'bg-blue-400' },
                    { c: 'Chile (SII)', b: 'bg-red-500' }
                  ].map((country, i) => (
                    <div key={i} className="bg-surface-light p-3 rounded-xl flex items-center gap-3 border border-border-color">
                       <div className={`size-3 rounded-full ${country.b}`}></div>
                       <span className="text-[10px] font-black uppercase tracking-widest">{country.c}</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blue Banner */}
      <section className="px-6 py-20">
         <div className="max-w-7xl mx-auto bg-primary rounded-[3.5rem] p-20 text-center space-y-10 relative overflow-hidden shadow-2xl shadow-primary/40">
            <h2 className="text-5xl md:text-7xl font-black text-white relative z-10 leading-tight tracking-tighter">Tu carrera merece <br /> ser profesional.</h2>
            <Link to="/pricing" className="bg-white text-primary px-12 py-6 rounded-full font-black text-xl hover:scale-105 transition-all inline-block relative z-10 shadow-2xl">
              Probar 14 Días Gratis
            </Link>
            <p className="text-white/60 text-xs relative z-10 font-bold uppercase tracking-widest">Únete a más de 2,400 traders hoy</p>
         </div>
      </section>

      <Footer />
      
      <style>{`
        @keyframes wave { 0%, 100% { height: 10px; } 50% { height: 40px; } }
        .animate-wave { animation: wave 1s ease-in-out infinite; }
        .stroke-round { stroke-linecap: round; }
      `}</style>
    </div>
  );
};

export default HomePage;
