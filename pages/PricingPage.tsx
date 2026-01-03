
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const PricingPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const plans = [
    {
      name: 'Básico',
      subtitle: 'Para traders que inician su camino a la rentabilidad.',
      price: '15',
      features: ['Voice Journal AI', 'Discipline Score', 'Conector Nativo MT4/5']
    },
    {
      name: 'Profesional',
      subtitle: 'Todo lo necesario para escalar y auditar tu carrera.',
      price: '20',
      features: ['Operaciones Mensuales Ilimitadas', 'Prop Firm Monitor', 'Módulo de Impuestos LATAM', 'Múltiples Cuentas de Trading'],
      recommended: true
    }
  ];

  const comparison = [
    { feature: 'Precio Mensual', tus: '$15 - $20', zella: '$49+', sync: '$29+' },
    { feature: 'Voice AI Journal', tus: true, zella: false, sync: false },
    { feature: 'Prop Firm Monitor', tus: true, zella: false, sync: false },
    { feature: 'Reportes Impuestos LATAM', tus: true, zella: false, sync: false },
    { feature: 'Soporte en Español', tus: 'NATIVO', zella: 'Limitado', sync: false },
    { feature: 'Experiencia Mobile-First', tus: true, zella: false, sync: 'Limitada' },
  ];

  return (
    <div className="bg-bg-dark min-h-screen">
      <Navbar />
      
      <main className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-primary text-sm">public</span>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Modelo PPP Activado</span>
            </div>
            <h1 className="text-6xl font-black">Invierte en tu Disciplina, <br /> no en Software Costoso</h1>
            <p className="text-text-muted text-xl max-w-3xl mx-auto">
              Precios justos diseñados para la realidad de LATAM con nuestro modelo de Paridad de Poder Adquisitivo (PPP). La misma tecnología de clase mundial, a una fracción del precio.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             {plans.map((plan, i) => (
               <div key={i} className={`bg-surface border p-10 rounded-4xl text-left relative transition-all duration-300 hover:translate-y-[-8px] ${plan.recommended ? 'border-primary shadow-2xl shadow-primary/10' : 'border-border-color'}`}>
                  {plan.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">RECOMENDADO</div>
                  )}
                  <h3 className="font-bold text-2xl mb-2">{plan.name}</h3>
                  <p className="text-text-muted text-sm mb-8">{plan.subtitle}</p>
                  <div className="flex items-end gap-1 mb-8">
                    <span className="text-5xl font-black">${plan.price}</span>
                    <span className="text-text-muted text-sm pb-1">/mes</span>
                  </div>
                  <Link to="/app" className={`block w-full text-center py-4 rounded-xl font-bold transition-colors mb-8 ${plan.recommended ? 'bg-primary text-white hover:bg-primary-hover' : 'bg-surface-light text-white hover:bg-border-color'}`}>
                    Comenzar Prueba de 7 Días
                  </Link>
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-4">Incluye:</div>
                    {plan.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-3 text-sm">
                        <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
               </div>
             ))}
          </div>

          <p className="text-text-muted text-xs">*Precios expresados en USD. La conversión a moneda local dependerá de tu método de pago.</p>

          {/* Comparison Table */}
          <div className="pt-32 space-y-12">
            <h2 className="text-4xl font-extrabold">Comparativa con Competidores</h2>
            <div className="bg-surface border border-border-color rounded-3xl overflow-hidden overflow-x-auto">
               <table className="w-full text-left min-w-[600px]">
                 <thead className="bg-surface-light border-b border-border-color">
                   <tr>
                     <th className="p-6 text-sm font-bold text-text-muted">Características</th>
                     <th className="p-6 text-sm font-bold text-primary">TusTrades IA</th>
                     <th className="p-6 text-sm font-bold text-text-muted">TradeZella</th>
                     <th className="p-6 text-sm font-bold text-text-muted">TraderSync</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-border-color">
                   {comparison.map((row, i) => (
                     <tr key={i} className="hover:bg-surface-light/50 transition-colors">
                       <td className="p-6 text-sm font-bold">{row.feature}</td>
                       <td className="p-6 text-sm font-bold text-primary">
                         {typeof row.tus === 'boolean' ? (row.tus ? <span className="material-symbols-outlined">check_circle</span> : <span className="material-symbols-outlined text-text-muted/30">cancel</span>) : row.tus}
                       </td>
                       <td className="p-6 text-sm font-bold text-text-muted/60">
                         {typeof row.zella === 'boolean' ? (row.zella ? <span className="material-symbols-outlined">check_circle</span> : <span className="material-symbols-outlined">cancel</span>) : row.zella}
                       </td>
                       <td className="p-6 text-sm font-bold text-text-muted/60">
                         {typeof row.sync === 'boolean' ? (row.sync ? <span className="material-symbols-outlined">check_circle</span> : <span className="material-symbols-outlined">cancel</span>) : row.sync}
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-32 max-w-3xl mx-auto space-y-12">
             <h2 className="text-4xl font-extrabold">Preguntas Frecuentes</h2>
             <div className="space-y-4">
                {[
                  { q: "¿Cómo funciona la prueba gratuita de 7 días?", a: "Tienes acceso completo a todas las funcionalidades del plan que elijas durante 7 días sin costo." },
                  { q: "¿Qué es el modelo de precios PPP?", a: "Es un ajuste de precios que realizamos para que sea accesible en economías de Latinoamérica." },
                  { q: "¿Puedo cambiar de plan más adelante?", a: "Sí, puedes subir o bajar de plan en cualquier momento desde tu panel de configuración." },
                  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjetas de crédito, débito y criptomonedas." }
                ].map((faq, i) => (
                  <div key={i} className="bg-surface border border-border-color rounded-2xl overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-8 py-6 flex justify-between items-center text-left font-bold transition-colors hover:bg-surface-light">
                      {faq.q}
                      <span className={`material-symbols-outlined transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>expand_more</span>
                    </button>
                    {openFaq === i && <div className="px-8 pb-6 text-text-muted text-sm leading-relaxed">{faq.a}</div>}
                  </div>
                ))}
             </div>
          </div>

          {/* Bottom CTA Card */}
          <div className="pt-32 pb-10">
            <div className="bg-surface border border-border-color p-16 rounded-4xl space-y-8 relative overflow-hidden shadow-2xl">
               <div className="size-16 bg-primary/20 rounded-2xl mx-auto flex items-center justify-center">
                 <span className="material-symbols-outlined text-primary text-4xl">rocket_launch</span>
               </div>
               <h2 className="text-4xl font-black">Empieza tu Prueba Gratuita y <br /> Audita tu Disciplina</h2>
               <p className="text-text-muted text-lg max-w-xl mx-auto font-medium">Únete a cientos de traders en LATAM que ya están mejorando su rentabilidad con disciplina basada en datos y reportes automáticos.</p>
               <button className="bg-primary hover:bg-primary-hover text-white px-10 py-5 rounded-full font-black text-lg transition-all shadow-xl shadow-primary/30">
                 Comenzar Ahora - Gratis
               </button>
               <p className="text-text-muted text-xs">Sin compromiso. Cancela cuando quieras.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PricingPage;
