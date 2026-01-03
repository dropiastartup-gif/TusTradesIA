
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  type: 'text' | 'image' | 'audio';
  imageUrl?: string;
  timestamp: string;
}

interface TradeSession {
  id: string;
  asset: string;
  date: string;
  status: 'Audited' | 'Pending' | 'Draft';
  score: number;
  lastMessage: string;
}

const AppPage: React.FC = () => {
  const [activePlaybook, setActivePlaybook] = useState('Morning Breakout');
  const [activeTab, setActiveTab] = useState<'editor' | 'analytics' | 'trades'>('trades');
  const [selectedTradeId, setSelectedTradeId] = useState('trade-1');
  const [newRule, setNewRule] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const tradeHistory: TradeSession[] = [
    { id: 'trade-1', asset: 'EURUSD', date: 'Hoy, 10:30 AM', status: 'Pending', score: 0, lastMessage: 'Esperando Stop Loss...' },
    { id: 'trade-2', asset: 'NAS100', date: 'Ayer, 14:15 PM', status: 'Audited', score: 95, lastMessage: 'Disciplina perfecta.' },
    { id: 'trade-3', asset: 'XAUUSD', date: '12 May, 09:00 AM', status: 'Audited', score: 45, lastMessage: 'Violación de riesgo detectada.' },
    { id: 'trade-4', asset: 'GBPUSD', date: '10 May, 11:20 AM', status: 'Audited', score: 88, lastMessage: 'Buen cumplimiento técnico.' },
  ];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: 'Hola. He recibido tu audio. He detectado que entraste en largo en EURUSD. Para completar la auditoría, ¿puedes subir una captura del gráfico?',
      type: 'text',
      timestamp: '10:30 AM'
    },
    {
      id: '2',
      role: 'user',
      content: 'Aquí tienes la captura del setup.',
      type: 'image',
      imageUrl: 'https://images.unsplash.com/photo-1611974717482-4828c31f501a?q=80&w=1000&auto=format&fit=crop',
      timestamp: '10:31 AM'
    },
    {
      id: '3',
      role: 'ai',
      content: 'Analizando imagen... Veo el barrido de liquidez en el bajo de Londres perfectamente alineado con tu Playbook. Sin embargo, no mencionaste tu Stop Loss en el audio. ¿Dónde lo ubicaste?',
      type: 'text',
      timestamp: '10:32 AM'
    }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const playbooks = [
    { name: 'Morning Breakout', rules: 8, audit: '92%', icon: 'insights' },
    { name: 'Scalping Gold', rules: 5, audit: '78%', icon: 'bolt' },
    { name: 'News Straddle', rules: 3, audit: '45%', icon: 'calendar_today' },
    { name: 'ICT Concepts', rules: 12, audit: 'Nuevo', icon: 'grid_view' }
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      type: 'text',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col font-sans">
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden pt-20">
        {/* Sidebar Principal (Playbooks) */}
        <aside className="w-80 border-r border-border-color flex flex-col bg-surface shrink-0 hidden lg:flex">
          <div className="p-8 space-y-8 flex-1 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h4 className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Mis Playbooks</h4>
                <button className="size-7 rounded-full bg-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-white text-sm">add</span>
                </button>
              </div>
              <div className="space-y-1.5">
                {playbooks.map((p, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActivePlaybook(p.name)}
                    className={`w-full p-4 rounded-2xl text-left transition-all flex items-center gap-4 border ${activePlaybook === p.name ? 'bg-surface-light border-primary/30 shadow-lg' : 'hover:bg-surface-light/30 border-transparent'}`}
                  >
                    <div className={`size-10 rounded-xl flex items-center justify-center transition-colors ${activePlaybook === p.name ? 'bg-primary text-white' : 'bg-bg-dark text-text-muted'}`}>
                      <span className="material-symbols-outlined text-xl">{p.icon}</span>
                    </div>
                    <div>
                      <div className="text-sm font-black tracking-tight">{p.name}</div>
                      <div className="text-[9px] text-text-muted font-bold uppercase tracking-wider">{p.rules} Reglas • {p.audit}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-border-color">
              <div className="bg-primary/5 p-6 rounded-[2rem] border border-primary/20 space-y-4 relative overflow-hidden">
                 <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Disciplina Semanal</div>
                 <div className="flex items-end gap-2">
                    <span className="text-4xl font-black">87%</span>
                    <span className="text-green-500 text-xs font-bold mb-1 flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-sm">trending_up</span> +5%
                    </span>
                 </div>
                 <div className="h-2 bg-bg-dark rounded-full overflow-hidden">
                    <div className="w-[87%] h-full bg-primary rounded-full transition-all duration-1000"></div>
                 </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col bg-bg-dark overflow-hidden">
          {/* Header Global Tabs */}
          <div className="px-8 md:px-14 pt-10 pb-6 border-b border-border-color shrink-0">
             <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-6">
                <div className="space-y-4">
                   <div className="flex items-center gap-4">
                     <h1 className="text-5xl font-black tracking-tight">{activePlaybook}</h1>
                     <span className="bg-primary/10 text-primary text-[10px] font-black px-3 py-1.5 rounded-full border border-primary/20 tracking-tighter uppercase">Trade Journal</span>
                   </div>
                   
                   <div className="flex bg-surface p-1 rounded-xl border border-border-color w-fit">
                      <button 
                        onClick={() => setActiveTab('trades')}
                        className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'trades' ? 'bg-surface-light text-white shadow-lg' : 'text-text-muted hover:text-white'}`}
                      >
                        Trades List
                      </button>
                      <button 
                        onClick={() => setActiveTab('editor')}
                        className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'editor' ? 'bg-surface-light text-white shadow-lg' : 'text-text-muted hover:text-white'}`}
                      >
                        Playbook Editor
                      </button>
                      <button 
                        onClick={() => setActiveTab('analytics')}
                        className={`px-6 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'analytics' ? 'bg-surface-light text-white shadow-lg' : 'text-text-muted hover:text-white'}`}
                      >
                        Analíticas IA
                      </button>
                   </div>
                </div>
                <div className="flex gap-4">
                  <button className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-primary/20">
                    <span className="material-symbols-outlined text-sm">add</span> Nuevo Trade
                  </button>
                </div>
             </div>
          </div>

          {activeTab === 'trades' && (
            <div className="flex-1 flex overflow-hidden animate-in fade-in duration-500">
              {/* Internal List of Trades */}
              <div className="w-80 border-r border-border-color flex flex-col shrink-0 bg-bg-dark/50">
                <div className="p-6 border-b border-border-color bg-surface/30">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-text-muted text-sm">search</span>
                    <input type="text" placeholder="Filtrar trades..." className="w-full bg-bg-dark border border-border-color rounded-xl pl-10 pr-4 py-2 text-[11px] font-bold text-white focus:border-primary focus:ring-0" />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  {tradeHistory.map((trade) => (
                    <button 
                      key={trade.id}
                      onClick={() => setSelectedTradeId(trade.id)}
                      className={`w-full p-4 rounded-2xl text-left border transition-all group ${selectedTradeId === trade.id ? 'bg-surface border-primary shadow-lg' : 'bg-transparent border-transparent hover:bg-surface/50'}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-black text-sm">{trade.asset}</span>
                        <div className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${trade.status === 'Audited' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20 animate-pulse'}`}>
                          {trade.status}
                        </div>
                      </div>
                      <div className="text-[10px] text-text-muted font-bold mb-3">{trade.date}</div>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-text-muted italic truncate pr-4">{trade.lastMessage}</span>
                        {trade.status === 'Audited' && (
                          <div className={`text-xs font-black ${trade.score > 80 ? 'text-green-500' : 'text-red-500'}`}>{trade.score}</div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Interface */}
              <div className="flex-1 flex flex-col relative bg-surface/10">
                <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
                  {messages.map((m) => (
                    <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'} space-y-2`}>
                        <div className={`p-5 rounded-3xl text-sm font-medium leading-relaxed shadow-lg ${
                          m.role === 'user' 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-surface-light border border-border-color text-white rounded-tl-none'
                        }`}>
                          {m.type === 'image' && (
                            <div className="mb-4 rounded-xl overflow-hidden border border-white/10">
                               <img src={m.imageUrl} alt="Chart Analysis" className="w-full h-auto max-h-[300px] object-cover hover:scale-105 transition-transform cursor-zoom-in" />
                               <div className="p-3 bg-black/40 text-[10px] font-black uppercase tracking-widest text-center flex items-center justify-center gap-2">
                                 <span className="material-symbols-outlined text-sm">visibility</span> Chart Analizado por IA
                               </div>
                            </div>
                          )}
                          {m.content}
                        </div>
                        <span className="text-[10px] font-black text-text-muted uppercase tracking-widest px-2">{m.timestamp}</span>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                {/* Chat Input */}
                <div className="p-8 pt-2">
                  <div className="bg-surface border border-border-color p-4 rounded-[2.5rem] shadow-2xl relative">
                    {isRecording && (
                      <div className="absolute inset-0 bg-primary/95 rounded-[2.5rem] flex items-center justify-between px-10 animate-in fade-in duration-300 z-10">
                        <div className="flex items-center gap-6">
                           <div className="flex gap-1.5 items-end h-8">
                            {[0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 1.0, 0.6].map((h, i) => (
                              <div key={i} className="w-2 bg-white rounded-full animate-wave" style={{ height: `${h * 100}%`, animationDelay: `${i * 100}ms` }}></div>
                            ))}
                          </div>
                          <span className="font-black text-white text-lg uppercase tracking-widest">Escuchando Voz...</span>
                        </div>
                        <button 
                          onClick={() => setIsRecording(false)}
                          className="bg-white text-primary px-8 py-3 rounded-full font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-transform"
                        >
                          Enviar Nota
                        </button>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3">
                      <button className="size-12 rounded-2xl bg-bg-dark border border-border-color flex items-center justify-center hover:text-primary transition-colors text-text-muted group">
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">image</span>
                      </button>
                      <input 
                        type="text" 
                        onKeyDown={(e) => e.key === 'Enter' && (handleSendMessage((e.target as HTMLInputElement).value), (e.target as HTMLInputElement).value = '')}
                        placeholder="Pregúntale a la IA sobre este trade..."
                        className="flex-1 bg-transparent border-none focus:ring-0 text-white font-bold placeholder:text-text-muted/40 px-2"
                      />
                      <button 
                        onClick={() => setIsRecording(true)}
                        className={`size-14 rounded-3xl flex items-center justify-center transition-all shadow-xl ${isRecording ? 'bg-white text-primary' : 'bg-primary text-white hover:scale-105 shadow-primary/20'}`}
                      >
                        <span className="material-symbols-outlined text-3xl">{isRecording ? 'stop' : 'mic'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'editor' && (
            <div className="p-8 md:p-14 space-y-12 animate-in fade-in duration-500 overflow-y-auto">
                <div className="bg-surface border border-border-color p-2 rounded-[1.5rem] flex items-center gap-4 shadow-xl">
                   <div className="pl-4 text-text-muted">
                      <span className="material-symbols-outlined text-2xl">add_task</span>
                   </div>
                   <input 
                     type="text" 
                     value={newRule}
                     onChange={(e) => setNewRule(e.target.value)}
                     placeholder="Ej: 'Esperar barrido de liquidez en el alto de Londres'..." 
                     className="bg-transparent border-none focus:ring-0 flex-1 text-base text-white py-4 font-bold placeholder:text-text-muted/40" 
                   />
                   <button className="bg-primary p-4 rounded-2xl hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-white text-2xl">arrow_forward</span>
                   </button>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-border-color pb-4">
                         <div className="flex items-center gap-3 text-xs font-black text-white uppercase tracking-widest">
                            <span className="material-symbols-outlined text-primary">login</span> Criterios Técnicos
                         </div>
                         <span className="text-[9px] font-black text-text-muted tracking-widest uppercase">3 Reglas</span>
                      </div>
                      <div className="space-y-4">
                         {[
                           'Sweat de liquidez en el alto/bajo de la sesión previa',
                           'Market Structure Shift (MSS) observado en 5m',
                           'Sin noticias de alto impacto en los próximos 30 min'
                         ].map((rule, i) => (
                           <div key={i} className="bg-surface border border-border-color p-6 rounded-3xl text-lg font-bold hover:border-primary/50 cursor-pointer flex justify-between items-center group shadow-sm transition-all hover:bg-surface-light/30">
                              <span className="pr-4">{rule}</span>
                              <span className="material-symbols-outlined text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">delete</span>
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-border-color pb-4">
                         <div className="flex items-center gap-3 text-xs font-black text-white uppercase tracking-widest">
                            <span className="material-symbols-outlined text-orange-500">shield</span> Gestión de Riesgo
                         </div>
                         <span className="text-[9px] font-black text-text-muted tracking-widest uppercase">2 Reglas</span>
                      </div>
                      <div className="space-y-4">
                         {[
                           'Riesgo por operación no excede el 1% del balance',
                           'Stop Loss colocado en nivel estructural lógico'
                         ].map((rule, i) => (
                           <div key={i} className="bg-surface border border-border-color p-6 rounded-3xl text-lg font-bold border-l-4 border-l-orange-500/40">
                              {rule}
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="p-8 md:p-14 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 overflow-y-auto">
                {/* Main Visual Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-surface border border-border-color p-8 rounded-[2.5rem] flex flex-col items-center justify-center space-y-6 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-all">
                      <span className="material-symbols-outlined text-6xl">pie_chart</span>
                    </div>
                    <div className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Win Rate Global</div>
                    <div className="relative size-40">
                      <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="42" fill="transparent" stroke="#1b1f27" strokeWidth="8" />
                        <circle cx="50" cy="50" r="42" fill="transparent" stroke="#0d59f2" strokeWidth="8" strokeDasharray="264" strokeDashoffset="84" strokeLinecap="round" className="transition-all duration-1000" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-4xl font-black">68%</span>
                        <span className="text-[9px] font-bold text-green-500 uppercase tracking-tighter">Healthy</span>
                      </div>
                    </div>
                    <div className="flex gap-4 w-full justify-between px-4">
                      <div className="text-center">
                        <div className="text-[9px] text-text-muted font-bold uppercase">Ganados</div>
                        <div className="text-sm font-black text-white">28</div>
                      </div>
                      <div className="text-center border-l border-border-color pl-4">
                        <div className="text-[9px] text-text-muted font-bold uppercase">Perdidos</div>
                        <div className="text-sm font-black text-white">14</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface border border-border-color p-8 rounded-[2.5rem] flex flex-col space-y-8 shadow-xl">
                    <div className="flex justify-between items-center">
                      <div className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Profit Factor</div>
                      <span className="material-symbols-outlined text-primary">analytics</span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="text-6xl font-black mb-4">2.41</div>
                      <div className="h-4 bg-bg-dark rounded-full overflow-hidden relative">
                        <div className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-500 via-orange-500 to-green-500 w-full opacity-20"></div>
                        <div className="h-full bg-primary w-[80%] rounded-full relative z-10 transition-all duration-1000 shadow-[0_0_15px_rgba(13,89,242,0.5)]"></div>
                      </div>
                      <div className="flex justify-between mt-2 text-[9px] font-black text-text-muted uppercase">
                        <span>Pobre</span>
                        <span>Medio</span>
                        <span className="text-primary">Profesional</span>
                      </div>
                    </div>
                    <p className="text-xs text-text-muted italic leading-relaxed">"Tu factor de beneficio indica que por cada $1 arriesgado, generas $2.41."</p>
                  </div>

                  <div className="bg-surface border border-border-color p-8 rounded-[2.5rem] flex flex-col justify-between shadow-xl">
                    <div className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em]">Riesgo : Beneficio Real</div>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="size-14 rounded-2xl bg-bg-dark border border-border-color flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary text-3xl">scale</span>
                        </div>
                        <div>
                          <div className="text-4xl font-black">1 : 2.8</div>
                          <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Ratio Promedio</div>
                        </div>
                      </div>
                      <div className="flex gap-1 h-3">
                        <div className="w-[26%] bg-red-500/80 rounded-l-md"></div>
                        <div className="flex-1 bg-green-500/80 rounded-r-md"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-black uppercase">
                          <span className="text-red-400">Risk</span>
                          <span className="text-green-400">Reward</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20">
                      <div className="text-[9px] font-black text-primary uppercase mb-1">Impacto IA</div>
                      <p className="text-[10px] text-white/80 font-medium">Mantener este ratio con tu win rate actual garantiza rentabilidad a largo plazo.</p>
                    </div>
                  </div>
                </div>

                {/* AI Suggestions & More Visuals */}
                <div className="grid lg:grid-cols-2 gap-8">
                   <div className="bg-surface border border-border-color p-10 rounded-[2.5rem] space-y-8">
                      <div className="flex justify-between items-center">
                        <h3 className="text-xl font-black uppercase tracking-tight">Rendimiento por Sesión</h3>
                        <span className="material-symbols-outlined text-text-muted">schedule</span>
                      </div>
                      <div className="space-y-6">
                        {[
                          { session: 'London Session', winRate: 76, color: 'bg-primary' },
                          { session: 'New York Open', winRate: 52, color: 'bg-blue-400' },
                          { session: 'NY Close / Asia', winRate: 34, color: 'bg-text-muted' }
                        ].map((s, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex justify-between text-xs font-black uppercase tracking-wider">
                              <span>{s.session}</span>
                              <span className="text-white">{s.winRate}%</span>
                            </div>
                            <div className="h-6 bg-bg-dark rounded-xl p-1">
                              <div className={`h-full rounded-lg ${s.color} transition-all duration-1000 shadow-lg`} style={{ width: `${s.winRate}%` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                   </div>

                   <div className="bg-primary/5 border border-primary/20 p-10 rounded-[2.5rem] space-y-6 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-6 opacity-10">
                        <span className="material-symbols-outlined text-6xl">auto_awesome</span>
                      </div>
                      <h3 className="text-xl font-black uppercase tracking-tight relative z-10">Patrón IA Detectado</h3>
                      <p className="text-sm text-text-muted leading-relaxed font-medium relative z-10">Tu <span className="text-white font-bold">drawdown un 15% mayor</span> los Martes entre las 10:00 y 11:30 AM EST. Se recomienda evitar entradas en este periodo de alta volatilidad sin dirección clara.</p>
                      <div className="pt-4 border-t border-white/10 flex justify-between items-center relative z-10">
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">Confianza: 94%</span>
                        <button className="text-[10px] font-black uppercase bg-primary text-white px-4 py-2 rounded-lg">Ver Detalle</button>
                      </div>
                   </div>
                </div>
            </div>
          )}
        </main>
      </div>
      <style>{`
        .stroke-round { stroke-linecap: round; }
        .shadow-glow { filter: drop-shadow(0 0 8px rgba(13, 89, 242, 0.4)); }
        @keyframes wave { 0%, 100% { height: 10px; } 50% { height: 30px; } }
        .animate-wave { animation: wave 1s ease-in-out infinite; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default AppPage;
