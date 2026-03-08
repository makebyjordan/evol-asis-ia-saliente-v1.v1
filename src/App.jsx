import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Bot, PhoneOutgoing, MessageCircle, ArrowRight, Zap, 
  CheckCircle2, TrendingUp, Users, Calendar, BarChart3, 
  ShieldCheck, ArrowUpRight, Check, X, Menu, Briefcase, 
  Globe, Clock, BrainCircuit, Activity, LineChart, Cpu, 
  Fingerprint, Database, Target, ChevronDown
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animaciones de entrada genéricas
      gsap.utils.toArray('.reveal-up').forEach((elem) => {
        gsap.fromTo(elem, 
          { y: 60, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1.2, 
            ease: "power3.out",
            scrollTrigger: {
              trigger: elem,
              start: "top 85%",
            }
          }
        );
      });

      // Listas escalonadas
      gsap.utils.toArray('.stagger-list').forEach((list) => {
        const items = list.querySelectorAll('.stagger-item');
        gsap.fromTo(items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: list,
              start: "top 80%",
            }
          }
        );
      });

      // Hero animaciones iniciales
      gsap.fromTo('.hero-badge', 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
      );
      gsap.fromTo('.hero-title', 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.3 }
      );
      gsap.fromTo('.hero-subtitle', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
      );
      gsap.fromTo('.hero-cta', 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.7 }
      );
      gsap.fromTo('.hero-visual',
        { scale: 0.95, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1.5, ease: "power2.out", delay: 0.8 }
      );

      // Efecto Navbar blur al scrollear
      ScrollTrigger.create({
        start: "top -50",
        end: 99999,
        toggleClass: { className: "bg-[#050505]/80 backdrop-blur-md border-b border-white/5", targets: ".navbar" }
      });

      // Panel flotante paralaje
      gsap.to('.dashboard-float', {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: '.dashboard-section',
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-[#050505] min-h-screen text-[#F5F5F0] font-sans selection:bg-[#D6C27A] selection:text-[#050505] overflow-hidden">
      
      {/* A. NAVBAR PREMIUM */}
      <nav className="navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer">
            <img src="/logo.png" alt="Evolvance Logo" className="w-8 h-8 object-contain" />
            <span className="font-outfit font-bold text-xl tracking-wide text-white">
              EVOLVANCE<span className="text-[#D6C27A]">.</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[rgba(255,255,255,0.72)] tracking-wide">
            <a href="#problema" className="hover:text-[#D6C27A] transition-colors">El Problema</a>
            <a href="#sistema" className="hover:text-[#D6C27A] transition-colors">El Sistema</a>
            <a href="#dashboard" className="hover:text-[#D6C27A] transition-colors">Capacidades</a>
            <a href="#pricing" className="hover:text-[#D6C27A] transition-colors">Planes</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 hover:text-white transition-colors text-sm font-medium">
              Iniciar Sesión
            </button>
            <a href="#contacto" className="bg-[#D6C27A] hover:bg-[#F4E7BE] text-[#050505] px-5 py-2.5 rounded-sm font-semibold text-sm transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(214,194,122,0.15)] hover:shadow-[0_0_25px_rgba(214,194,122,0.3)]">
              Implantar Sistema <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* B. HERO DE ALTO IMPACTO */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 px-6 lg:min-h-[90vh] flex flex-col justify-center">
        {/* Glowing background elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#D6C27A]/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div className="flex flex-col items-start">
            <div className="hero-badge flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#D6C27A]/20 bg-[#D6C27A]/5 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#D6C27A] animate-pulse"></span>
              <span className="text-xs font-mono text-[#D6C27A] uppercase tracking-wider">Evolvance Outbound AI</span>
            </div>
            
            <h1 className="hero-title font-outfit text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              Tus leads no esperan.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D6C27A] via-[#F4E7BE] to-[#BFA85A]">
                Tu IA les contacta<br />al instante.
              </span>
            </h1>
            
            <p className="hero-subtitle text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-inter leading-relaxed max-w-xl mb-10">
              El asistente comercial saliente que llama y escribe por WhatsApp a cada lead generado. Filtra, cualifica y agenda la reunión antes de que tu equipo comercial mueva un dedo.
            </p>
            
            <div className="hero-cta flex flex-wrap items-center gap-4 w-full">
              <button className="bg-[#D6C27A] hover:bg-[#F4E7BE] text-[#050505] px-7 py-4 rounded-sm font-semibold transition-all duration-300 flex items-center gap-2 shadow-[0_0_30px_rgba(214,194,122,0.2)] hover:shadow-[0_0_40px_rgba(214,194,122,0.4)]">
                Activar Asistente Saliente
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-7 py-4 rounded-sm font-semibold border border-white/10 hover:border-[#D6C27A]/50 bg-white/5 hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
                Ver demostración
              </button>
            </div>

            <div className="hero-cta mt-10 flex items-center gap-6 font-mono text-xs text-[rgba(255,255,255,0.5)]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D6C27A]" /> <span>Voz IA + WhatsApp</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D6C27A]" /> <span>Integración CRM</span>
              </div>
            </div>
          </div>

          {/* Hero Visual - Premium Mock representation */}
          <div className="hero-visual relative w-full aspect-square md:aspect-auto md:h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0D0D0D] to-[#050505] border border-white/5 rounded-2xl shadow-2xl overflow-hidden relative group">
              {/* Decorative headers */}
              <div className="h-12 border-b border-white/5 flex items-center px-4 justify-between bg-black/40">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                </div>
                <div className="font-mono text-[10px] text-white/40 tracking-widest uppercase">Evolvance Outbound Engine v2.4</div>
              </div>

              <div className="p-6 relative h-[calc(100%-3rem)] flex flex-col justify-end">
                {/* Background Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                
                {/* UI Elements inside mock */}
                <div className="relative z-10 w-full mb-auto mt-4">
                  <div className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg p-4 mb-4 flex items-center justify-between shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#D6C27A]/10 flex items-center justify-center border border-[#D6C27A]/30">
                        <PhoneOutgoing className="w-5 h-5 text-[#D6C27A]" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Llamada saliente en curso</div>
                        <div className="text-xs text-white/50 font-mono mt-0.5">Lead: Carlos M. — Campaña Q3</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6C27A] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D6C27A]"></span>
                      </span>
                      <span className="text-xs font-mono text-[#D6C27A]">00:42</span>
                    </div>
                  </div>

                  <div className="w-[85%] ml-auto bg-[#D6C27A]/10 border border-[#D6C27A]/20 rounded-lg rounded-tr-none p-4 mb-4">
                    <p className="text-sm text-white/90">Hola Carlos, soy el asistente de Evolvance. Vi que acabas de solicitar información sobre nuestros servicios. ¿Tienes un minuto para comentarlo?</p>
                  </div>
                  
                  <div className="w-[85%] bg-white/5 border border-white/5 rounded-lg rounded-tl-none p-4">
                    <p className="text-sm text-white/70">Sí, claro. Estaba buscando automatizar mi equipo comercial.</p>
                  </div>
                </div>

                {/* Status Bar */}
                <div className="w-full bg-black/50 backdrop-blur-md border border-white/10 rounded-lg p-3 flex justify-between items-center relative z-10">
                  <div className="flex gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider">Intención</span>
                      <span className="text-xs text-[#D6C27A] font-semibold">Alta (89%)</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider">Estado</span>
                      <span className="text-xs text-white">Cualificando</span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#D6C27A] to-[#BFA85A] flex items-center justify-center shadow-[0_0_15px_rgba(214,194,122,0.4)]">
                    <BrainCircuit className="w-4 h-4 text-black" />
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. SECCIÓN DE PROBLEMA */}
      <section id="problema" className="py-24 px-6 bg-[#0D0D0D] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="reveal-up mb-16 max-w-3xl">
            <h2 className="font-outfit text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              Generas leads, pero <span className="text-red-400/80">el tiempo los enfría.</span>
            </h2>
            <p className="text-lg text-[rgba(255,255,255,0.72)] font-inter leading-relaxed">
              Pagas por tráfico y campañas. Un usuario deja sus datos motivado. Pero tu equipo comercial está reunido, fuera de horario o saturado. Cuando logran llamarle horas después, la oportunidad ya se ha evaporado.
            </p>
          </div>

          <div className="stagger-list grid md:grid-cols-3 gap-6">
            {[
              { title: "Dinero desperdiciado", desc: "Leads de campañas que no responden por falta de velocidad en el primer contacto." },
              { title: "Equipo saturado", desc: "Tus comerciales gastan el 60% de su tiempo persiguiendo teléfonos que no contestan." },
              { title: "Seguimiento inconsistente", desc: "No hay capacidad humana para insistir 5 veces por diferentes canales a cada lead." }
            ].map((item, i) => (
              <div key={i} className="stagger-item bg-[#050505] p-8 border border-white/5 hover:border-white/10 transition-colors rounded-sm group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-red-900/20 group-hover:bg-red-900/40 transition-colors"></div>
                <div className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center mb-6">
                  <X className="text-red-400/60 w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. SECCIÓN DE SOLUCIÓN */}
      <section id="sistema" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#D6C27A]/5 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto text-center mb-20 reveal-up relative z-10">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[#D6C27A]/20 bg-[#D6C27A]/5 mb-6 text-sm font-mono text-[#D6C27A]">
            La solución inteligente
          </div>
          <h2 className="font-outfit text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Primero responde la IA.<br />
            <span className="text-[rgba(255,255,255,0.5)]">Después entra el comercial.</span>
          </h2>
          <p className="text-lg text-[rgba(255,255,255,0.72)] max-w-2xl mx-auto font-inter">
            Evolvance conecta un sistema autónomo a tu canal de captación. El lead entra. El sistema detecta la alerta. La IA llama o escribe en menos de 60 segundos. Y tu equipo solo habla con quien ya está listo para comprar.
          </p>
        </div>

        {/* E. CÓMO FUNCIONA (Software Steps) */}
        <div className="max-w-6xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="stagger-list space-y-8">
            {[
              { step: "01", title: "Captura en tiempo real", desc: "El lead entra desde tu formulario, Facebook Ads, Google o CRM.", icon: <Database className="w-5 h-5" /> },
              { step: "02", title: "Contacto omnicanal ultra-rápido", desc: "El sistema dispara una llamada de voz IA natural o un mensaje de WhatsApp en segundos.", icon: <Zap className="w-5 h-5 text-[#D6C27A]" /> },
              { step: "03", title: "Conversación y Cualificación", desc: "El asistente resuelve dudas, perfila al cliente y detecta la intención real de compra.", icon: <MessageCircle className="w-5 h-5" /> },
              { step: "04", title: "Cierre de cita o derivación", desc: "Agenda directamente en el calendario o transfiere la llamada a un asesor humano experto.", icon: <Calendar className="w-5 h-5" /> },
            ].map((item, i) => (
              <div key={i} className="stagger-item flex gap-6 relative">
                {i !== 3 && <div className="absolute left-[24px] top-14 bottom-[-32px] w-[1px] bg-white/10"></div>}
                <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-[#0D0D0D] border border-white/10 rounded-sm flex items-center justify-center font-mono text-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-2 flex items-center gap-3">
                    <span className="text-[#D6C27A] font-mono text-xs">{item.step}</span>
                    {item.title}
                  </h4>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative h-[600px] w-full reveal-up dashboard-float hidden lg:block">
            {/* Abstract visual of data flow */}
            <div className="absolute inset-0 bg-[#0D0D0D] border border-white/5 rounded-xl overflow-hidden flex flex-col p-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="text-sm font-mono text-[#D6C27A]">Flujo de trabajo activo</div>
                <Activity className="w-4 h-4 text-white/40" />
              </div>
              
              <div className="flex-1 flex flex-col gap-4 relative">
                <div className="absolute left-6 top-8 bottom-8 w-[1px] bg-gradient-to-b from-white/5 via-[#D6C27A]/50 to-white/5"></div>
                
                {[1,2,3,4].map((v, i) => (
                  <div key={v} className="ml-12 bg-black/50 border border-white/5 p-4 rounded-sm flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <div className="w-24 h-2 bg-white/10 rounded-full"></div>
                      <div className="w-16 h-2 bg-white/5 rounded-full"></div>
                    </div>
                    {i === 1 ? (
                      <div className="w-6 h-6 rounded-full bg-[#D6C27A]/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-[#D6C27A]" />
                      </div>
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-white/20"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. CAPACIDADES DEL SISTEMA / G. CASOS DE USO TABS */}
      <section className="py-24 px-6 bg-[#0D0D0D] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal-up">
            <div>
              <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">Ingeniería de ventas automatizada.</h2>
              <p className="text-[rgba(255,255,255,0.5)] max-w-lg">Funcionalidades empresariales diseñadas para mantener el sistema operando 24/7 sin fricción.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 text-sm font-mono text-[#D6C27A] hover:text-[#F4E7BE] transition-colors mt-6 md:mt-0">
              Ver documentación técnica <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-list">
            {[
              { title: "Voz Saliente Natural", icon: <Bot />, desc: "Modelos de voz clonados o hiper-realistas que gestionan latencia y pausas conversacionales." },
              { title: "Flujos de WhatsApp", icon: <MessageCircle />, desc: "Secuencias reactivas en WhatsApp Business API basadas en el comportamiento del lead." },
              { title: "Score de Intención", icon: <Target />, desc: "Algoritmo de calificación que etiqueta a cada contacto según su probabilidad de cierre." },
              { title: "Reactivación de BB.DD", icon: <Database />, desc: "Carga listas históricas inyectando nueva vida a leads dormidos del trimestre anterior." },
              { title: "Agendado Inteligente", icon: <Calendar />, desc: "Lectura bidireccional de calendarios (Google/Outlook) para fijar reuniones en huecos libres." },
              { title: "Sincronización CRM", icon: <Briefcase />, desc: "Volcado automático de resúmenes, objeciones y estado de calificación a HubSpot, Salesforce, etc." }
            ].map((feat, i) => (
              <div key={i} className="stagger-item p-6 border border-white/5 hover:border-[#D6C27A]/30 bg-[#050505] transition-all group rounded-sm cursor-default">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#D6C27A]/10 transition-colors">
                  <div className="text-white/70 group-hover:text-[#D6C27A] transition-colors flex items-center justify-center w-5 h-5">
                    {feat.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-3">{feat.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed font-inter">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. DASHBOARD VISUAL PREMIUM */}
      <section id="dashboard" className="py-32 px-6 relative dashboard-section">
        <div className="max-w-7xl mx-auto flex flex-col items-center reveal-up">
          <h2 className="font-outfit text-3xl md:text-5xl font-bold mb-16 text-center">
            Control total sobre el volumen.
          </h2>

          <div className="w-full max-w-5xl bg-[#0D0D0D] border border-white/10 p-2 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)]">
            <div className="bg-[#050505] rounded-lg border border-white/5 overflow-hidden">
              {/* Header Dashboard */}
              <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-black/40">
                <div className="font-mono text-sm text-white">Centro de Operaciones de Leads</div>
                <div className="flex gap-4">
                  <span className="text-xs text-[#D6C27A] bg-[#D6C27A]/10 px-2 py-1 rounded border border-[#D6C27A]/20">Sistema Activo</span>
                  <span className="text-xs text-white/40 px-2 py-1">Últimos 30 días</span>
                </div>
              </div>
              
              {/* Body Dashboard */}
              <div className="p-6 grid gap-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Leads Ingestados", val: "1,248", icon: <Users /> },
                    { label: "Contactados (< 1m)", val: "94%", icon: <Clock /> },
                    { label: "Citas Agendadas", val: "182", icon: <Calendar /> },
                    { label: "Ahorro Hrs Comerciales", val: "340h", icon: <Activity /> },
                  ].map((stat, i) => (
                    <div key={i} className="bg-[#0D0D0D] border border-white/5 p-4 rounded-md">
                      <div className="flex items-center gap-2 mb-3 text-white/40">
                        {React.cloneElement(stat.icon, { className: "w-4 h-4" })}
                        <span className="text-xs font-mono uppercase tracking-wider">{stat.label}</span>
                      </div>
                      <div className="text-2xl font-semibold text-white">{stat.val}</div>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 bg-[#0D0D0D] border border-white/5 p-5 rounded-md h-[250px] flex flex-col justify-between relative overflow-hidden">
                    <div className="text-sm font-semibold text-white mb-4 z-10">Tasa de Conversión por Pipeline</div>
                    <div className="absolute inset-0 pt-16 px-4">
                      {/* Fake graph lines */}
                      <svg viewBox="0 0 100 50" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                        <path d="M0,50 Q10,20 25,35 T50,20 T75,30 T100,5" fill="none" stroke="rgba(214,194,122,0.4)" strokeWidth="1" />
                        <path d="M0,50 Q10,20 25,35 T50,20 T75,30 T100,5 L100,50 L0,50 Z" fill="url(#gradGraph)" />
                        <defs>
                          <linearGradient id="gradGraph" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="rgba(214,194,122,0.1)"></stop>
                            <stop offset="100%" stopColor="rgba(214,194,122,0)"></stop>
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>
                  <div className="bg-[#0D0D0D] border border-white/5 p-5 rounded-md">
                     <div className="text-sm font-semibold text-white mb-6">Últimas Interacciones</div>
                     <div className="space-y-4">
                       {[
                         { ch: "Llamada Voz", t: "Hace 2 min", st: "Cualificado" },
                         { ch: "WhatsApp", t: "Hace 5 min", st: "Agendado" },
                         { ch: "Llamada Voz", t: "Hace 12 min", st: "No contesta" }
                       ].map((n, i) => (
                         <div key={i} className="flex justify-between items-center text-xs">
                           <div className="flex items-center gap-2 text-white/70">
                             <div className={`w-1.5 h-1.5 rounded-full ${n.st === 'Agendado' ? 'bg-[#D6C27A]' : 'bg-white/20'}`}></div>
                             {n.ch}
                           </div>
                           <div className="text-white/40">{n.t}</div>
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. DIFERENCIADORES DE EVOLVANCE */}
      <section className="py-20 px-6 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2 reveal-up">
            <div className="w-16 h-16 bg-[#D6C27A] mb-8 flex items-center justify-center rounded-sm">
              <Fingerprint className="w-8 h-8 text-[#050505]" />
            </div>
            <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-6">No instalamos software.<br />Diseñamos procesos comerciales.</h2>
            <p className="text-lg text-[rgba(255,255,255,0.7)] font-inter mb-8">
              Una IA genérica no sirve para vender. En Evolvance configuramos la lógica comercial de tu empresa en el sistema: adaptamos guiones, entrenamos el flujo de objeciones y conectamos el resultado directamente con tu equipo de ventas.
            </p>
            <ul className="space-y-4 text-sm font-medium">
              {[
                "Setup estratégico por ingenieros consultores",
                "Optimización de guiones de prospección",
                "Integración técnica con tu stack actual"
              ].map((li, i) => (
                <li key={i} className="flex items-center gap-3 text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#D6C27A]" />
                  {li}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-1/2 w-full grid grid-cols-2 gap-4 stagger-list">
            <div className="stagger-item bg-[#0D0D0D] border border-white/5 aspect-square rounded-sm p-6 flex flex-col justify-end">
              <span className="text-4xl font-bold font-outfit text-[#D6C27A] mb-2">3x</span>
              <span className="text-sm text-white/50 leading-tight">Aumento en tasa de contacto efectivo</span>
            </div>
            <div className="stagger-item bg-[#0D0D0D] border border-white/5 aspect-square rounded-sm p-6 flex flex-col justify-end translate-y-8">
              <span className="text-4xl font-bold font-outfit text-white mb-2">&lt;1m</span>
              <span className="text-sm text-white/50 leading-tight">Tiempo promedio de primera respuesta</span>
            </div>
          </div>
        </div>
      </section>

      {/* J. PRICING OBLIGATORIO */}
      <section id="pricing" className="py-32 px-6 bg-[#050505] relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20 reveal-up">
            <h2 className="font-outfit text-4xl font-bold mb-4">Inversión clara. ROI inmediato.</h2>
            <p className="text-[rgba(255,255,255,0.6)] font-inter text-lg">
              Sistemas llave en mano. Elige el volumen que necesitas automatizar y el nivel de profundidad de tu asistente.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch stagger-list">
            {/* Launch */}
            <div className="stagger-item flex flex-col bg-[#0D0D0D] border border-white/5 p-8 rounded-sm hover:border-white/10 transition-colors">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Plan Launch</h3>
                <p className="text-sm text-white/50">Automatización inicial de contactos.</p>
              </div>
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-outfit font-bold">590 €</span>
                  <span className="text-sm text-white/40">/mes</span>
                </div>
                <div className="text-xs text-white/60 font-mono">+ Setup: 1.490 €</div>
              </div>
              <a href="#contacto" className="w-full text-center py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-sm border border-white/10 transition-colors mb-8 text-sm">Contratar Plan Launch</a>
              <ul className="space-y-4 text-sm text-white/80 flex-1">
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Hasta 150 leads/mes</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> WhatsApp automatizado</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> 1 flujo principal</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Calificación básica</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Resumen de conversaciones</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Panel simple y derivación comercial</li>
              </ul>
            </div>

            {/* Growth */}
            <div className="stagger-item flex flex-col bg-[#050505] border border-[#D6C27A] p-8 rounded-sm relative transform scale-105 shadow-[0_0_30px_rgba(214,194,122,0.1)] z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#D6C27A] py-1 px-4 text-[#050505] text-[10px] font-bold tracking-widest uppercase rounded-b-sm">
                Avanzado - Recomendado
              </div>
              <div className="mb-6 mt-2">
                <h3 className="text-xl font-bold mb-2">Plan Growth</h3>
                <p className="text-sm text-white/50">Prospección total voz y texto.</p>
              </div>
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-4xl font-outfit font-bold text-[#D6C27A]">1.190 €</span>
                  <span className="text-sm text-white/40">/mes</span>
                </div>
                <div className="text-xs text-[#D6C27A]/60 font-mono">+ Setup: 2.490 €</div>
              </div>
              <a href="#contacto" className="w-full text-center py-3 bg-[#D6C27A] hover:bg-[#F4E7BE] text-[#050505] font-semibold rounded-sm transition-colors mb-8 text-sm">Contratar Plan Growth</a>
              <ul className="space-y-4 text-sm text-white/80 flex-1">
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Hasta 500 leads/mes</li>
                <li className="flex items-start gap-3 text-white font-medium"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> WhatsApp + Voz saliente IA</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Calificación avanzada</li>
                <li className="flex items-start gap-3 text-white font-medium"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Agendado de citas automáticas</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Integración completa CRM</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Reactivación de leads</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> 2 flujos y paneles avanzados</li>
              </ul>
            </div>

            {/* Scale */}
            <div className="stagger-item flex flex-col bg-[#0D0D0D] border border-white/5 p-8 rounded-sm hover:border-white/10 transition-colors">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Plan Scale</h3>
                <p className="text-sm text-white/50">Alto volumen y multi-arquitectura.</p>
              </div>
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-outfit font-bold">2.490 €</span>
                  <span className="text-sm text-white/40">/mes</span>
                </div>
                <div className="text-xs text-white/60 font-mono">+ Setup: 4.900 €</div>
              </div>
              <a href="#contacto" className="w-full text-center py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-sm border border-white/10 transition-colors mb-8 text-sm">Contactar Ventas</a>
              <ul className="space-y-4 text-sm text-white/80 flex-1">
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Hasta 1.500 leads/mes</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Múltiples flujos complejos</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Voz + WhatsApp + CRM profundo</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Seguimiento multietapa</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Segmentación y varios guiones</li>
                <li className="flex items-start gap-3"><Check className="w-4 h-4 text-[#D6C27A] mt-0.5 shrink-0" /> Soporte prioritario y analítica ad-hoc</li>
              </ul>
            </div>
          </div>

          <p className="text-center text-xs font-mono text-white/40 mt-12 mb-0">
            * El consumo adicional o las integraciones avanzadas se presupuestan según volumen, canal y complejidad.
          </p>
        </div>
      </section>

      {/* K. FAQ */}
      <section className="py-24 px-6 bg-[#0D0D0D] border-y border-white/5">
        <div className="max-w-4xl mx-auto reveal-up">
          <h2 className="font-outfit text-3xl font-bold mb-12 text-center">Respuestas rápidas</h2>
          
          <div className="grid gap-4">
            {[
              { q: "¿La IA sustituye a mi equipo comercial?", a: "No. La IA hace el trabajo de desgaste: contactar 5 veces, filtrar al curioso del comprador, e informar sobre el servicio. Tu comercial interviene cuando hay valor real para cerrar la venta." },
              { q: "¿Puede llamar de verdad a un lead?", a: "Sí. Generamos llamadas de voz naturales, que pueden interrumpirse si el humano habla, manejan pausas y suenan indistinguibles de una llamada de pre-filtro estándar." },
              { q: "¿Escribe por WhatsApp automáticamente?", a: "Sí. A través de la API oficial de WhatsApp Business. Mantiene conversaciones dinámicas sin parecer un bot de botones cerrado." },
              { q: "¿Sirve para bases de datos antiguas?", a: "Es uno de sus mejores usos. Puedes cargar 2.000 leads de hace 6 meses y la IA los contactará masivamente para ver quién vuelve a estar interesado, generando citas automáticas." },
              { q: "¿Cuánto tarda en implantarse?", a: "El Setup estratégico (análisis, guiones, entrenamiento e integración base) toma entre 2 y 4 semanas dependiendo de la complejidad de los flujos requeridos." },
              { q: "¿Qué pasa si el lead quiere hablar con una persona?", a: "El sistema está configurado para detectar intenciones de derivación (ej: 'quiero que me llame un humano'). Finaliza con educación y lanza un ping instantáneo a tu equipo con la transcripción." }
            ].map((faq, i) => (
              <details key={i} className="group bg-[#050505] border border-white/5 rounded-sm overflow-hidden">
                <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-white/90 group-open:text-[#D6C27A] transition-colors">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-white/40 group-open:text-[#D6C27A] transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-6 text-sm text-white/60 font-inter leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* L. CTA FINAL */}
      <section className="py-32 px-6 relative bg-gradient-to-b from-[#050505] to-[#0D0D0D]">
        <div className="max-w-5xl mx-auto text-center reveal-up bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjE0LDE5NCwxMjIsMC4xKSIvPjwvc3ZnPg==')] py-20 px-6 border border-[#D6C27A]/20 rounded-xl relative overflow-hidden">
          {/* Overlay gradient over pattern */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/50 to-[#050505] z-0"></div>
          
          <div className="relative z-10">
            <h2 className="font-outfit text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">
              Convierte velocidad <span className="text-[#D6C27A]">en ventas.</span>
            </h2>
            <p className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] max-w-2xl mx-auto mb-10 font-inter">
              Activa tu asistente comercial saliente. Responde en segundos a cada lead generado. Convierte más sin ampliar nóminas y automatiza el desgaste del primer contacto.
            </p>
            
            <a href="#contacto" className="inline-flex items-center gap-3 bg-[#D6C27A] hover:bg-[#F4E7BE] text-[#050505] px-8 py-4 rounded-sm font-bold text-lg transition-all duration-300 shadow-[0_0_40px_rgba(214,194,122,0.2)] hover:shadow-[0_0_60px_rgba(214,194,122,0.4)]">
              Agendar Auditoría Comercial <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* M. FOOTER */}
      <footer className="bg-[#050505] pt-20 pb-10 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="Evolvance Logo" className="w-8 h-8 object-contain" />
              <span className="font-outfit font-bold tracking-wide text-white">
                EVOLVANCE<span className="text-[#D6C27A]">.</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Sistemas de automatización y asistentes de IA para escalar ventas empujando la tecnología al extremo operativo.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Servicios</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li><a href="#" className="hover:text-[#D6C27A] transition-colors">Outbound AI Assistant</a></li>
              <li><a href="#" className="hover:text-[#D6C27A] transition-colors">Inbound Triage</a></li>
              <li><a href="#" className="hover:text-[#D6C27A] transition-colors">Automatización Operativa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Empresa</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li><a href="#" className="hover:text-[#D6C27A] transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-[#D6C27A] transition-colors">Casos de Éxito</a></li>
              <li><a href="#" className="hover:text-[#D6C27A] transition-colors">Metodología</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contacto</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li><a href="mailto:hello@evolvance.es" className="hover:text-[#D6C27A] transition-colors flex items-center gap-2"><Globe className="w-4 h-4"/> hello@evolvance.es</a></li>
              <li><span className="flex items-center gap-2"><Activity className="w-4 h-4" /> Sistemas activos 24/7</span></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/30 font-mono">
          <p>© {new Date().getFullYear()} Evolvance Technologies. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="/privacidad" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacidad</a>
            <a href="/aviso-legal" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Aviso Legal</a>
            <a href="/terminos" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Términos de Servicio</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
