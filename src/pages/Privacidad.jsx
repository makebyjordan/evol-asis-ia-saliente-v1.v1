import React from 'react';
import { Bot, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Privacidad() {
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
        <h1 className="font-outfit text-4xl md:text-5xl font-bold mb-8 text-white tracking-tight">Política de Privacidad</h1>
        <div className="prose prose-invert prose-p:text-[rgba(255,255,255,0.72)] prose-h2:text-white prose-h2:font-outfit prose-h2:mt-12 prose-h2:mb-4 prose-a:text-[#D6C27A] max-w-none font-inter text-base leading-relaxed">
          <p className="mb-6 font-mono text-xs text-white/40 uppercase tracking-widest">Última actualización: Marzo 2026</p>
          
          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">1. Identificación del responsable corporativo</h2>
          <p className="mb-4">En cumplimiento de la legislación de protección de datos aplicable, te informamos que los datos personales recogidos en esta web son tratados por Evolvance Technologies.</p>
          
          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">2. Finalidad del tratamiento y recolección de datos</h2>
          <p className="mb-4">Tus datos personales son recogidos exclusivamente con las siguientes finalidades corporativas:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2 text-[rgba(255,255,255,0.72)]">
            <li>Gestión y ejecución de nuestros servicios de Outbound AI Assistant.</li>
            <li>Respuesta y contacto a peticiones comerciales realizadas a través de los canales digitales de la plataforma.</li>
            <li>Mantenimiento de relaciones empresariales, envío de auditorías y presupuestos a medida.</li>
            <li>Mejora del rendimiento analítico de nuestros modelos operativos (anonimizando la base previa).</li>
          </ul>

          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">3. Derechos de los usuarios</h2>
          <p className="mb-4">Cualquier persona tiene derecho a obtener confirmación sobre el tratamiento de sus datos personales en nuestro sistema. En cualquier momento puedes ejercer los derechos de Acceso, Rectificación, Supresión, Oposición, Limitación y Portabilidad enviando un correo a <a href="mailto:hello@evolvance.es" className="text-[#D6C27A] hover:underline">hello@evolvance.es</a> indicando en el asunto "Protección de Datos".</p>

          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">4. Tiempo de conservación y medidas de seguridad</h2>
          <p className="mb-4">Los datos se conservarán durante el tiempo necesario para cumplir con la finalidad operativa para la que se recabaron y, en todo caso, durante el tiempo en que pueda exigirse algún tipo de responsabilidad derivada del tratamiento. Evolvance implementa infraestructuras de seguridad avanzadas e integraciones cifradas que aseguran la confidencialidad de todo el ecosistema y previenen el acceso de terceros no autorizados.</p>
        </div>
      </main>
      
      <footer className="bg-[#0D0D0D] border-t border-white/5 py-8 text-center text-sm font-mono text-white/40">
        <p>© {new Date().getFullYear()} Evolvance Technologies. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
