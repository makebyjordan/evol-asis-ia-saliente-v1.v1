import React from 'react';
import { Bot, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AvisoLegal() {
  return (
    <div className="bg-[#050505] min-h-screen text-[#F5F5F0] font-sans selection:bg-[#D6C27A] selection:text-[#050505]">
      <nav className="border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-50 py-5">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
            <img src="/logo.png" alt="Evolvance Logo" className="w-8 h-8 object-contain" />
            <span className="font-outfit font-bold text-xl tracking-wide text-white">
              EVOLVANCE<span className="text-[#D6C27A]">.</span>
            </span>
          </Link>
          <Link to="/" className="text-sm font-medium text-[rgba(255,255,255,0.72)] hover:text-[#D6C27A] transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Volver al Inicio
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-20 pb-32">
        <h1 className="font-outfit text-4xl md:text-5xl font-bold mb-8 text-white tracking-tight">Aviso Legal</h1>
        <div className="prose prose-invert prose-p:text-[rgba(255,255,255,0.72)] prose-h2:text-white prose-h2:font-outfit prose-h2:mt-12 prose-h2:mb-4 prose-a:text-[#D6C27A] max-w-none font-inter text-base leading-relaxed">
          <p className="mb-6 font-mono text-xs text-white/40 uppercase tracking-widest">Condiciones Generales de Uso</p>
          
          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">1. Titularidad del dominio</h2>
          <p className="mb-4">Evolvance.es (en adelante, "la plataforma") es propiedad de Evolvance Technologies.</p>
          <p className="mb-4">Para contactarnos respecto a este aviso legal, puedes enviar un correo electrónico a: <a href="mailto:hello@evolvance.es" className="text-[#D6C27A] hover:underline">hello@evolvance.es</a>.</p>
          
          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">2. Objeto corporativo</h2>
          <p className="mb-4">Esta plataforma tiene como objetivo presentar los servicios tecnológicos de automatización avanzada (Outbound AI Assistant, Inbound Triage y Automatización Operativa). Toda la información contenida en la web se ofrece como orientación comercial y estratégica para empresas B2B.</p>

          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">3. Propiedad Intelectual e Industrial</h2>
          <p className="mb-4">El diseño, arquitectura, código fuente, logotipos (incluyendo el diseño original en dorado y el robot premium), marcas, textos y estructuras subyacentes de la página son titularidad exclusiva de Evolvance y están protegidos de modo fehaciente por las leyes de Propiedad Intelectual e Industrial correspondientes.</p>
          <p className="mb-4">La reproducción total o parcial del diseño comercial, la estética, o los copies orientados al retorno de inversión (ROI) orientados a negocios parecidos quedan prohibidos sin permiso por escrito del titular.</p>

          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">4. Exclusión de garantías y responsabilidad</h2>
          <p className="mb-4">Evolvance Technologies no se hace responsable en ningún caso de los daños y perjuicios de toda naturaleza que puedan ocasionar, a título enunciativo: problemas de infraestructura de los proveedores de IA externos (modelos base inoperativos temporalmente o cortes de conexión), mal uso de la API por parte del usuario y alteraciones de software ajenas al control de nuestros ingenieros.</p>
        </div>
      </main>
      
      <footer className="bg-[#0D0D0D] border-t border-white/5 py-8 text-center text-sm font-mono text-white/40">
        <p>© {new Date().getFullYear()} Evolvance Technologies. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
