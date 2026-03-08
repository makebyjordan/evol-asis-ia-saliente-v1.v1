import React from 'react';
import { Bot, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Terminos() {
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
        <h1 className="font-outfit text-4xl md:text-5xl font-bold mb-8 text-white tracking-tight">Términos de Servicio</h1>
        <div className="prose prose-invert prose-p:text-[rgba(255,255,255,0.72)] prose-h2:text-white prose-h2:font-outfit prose-h2:mt-12 prose-h2:mb-4 prose-a:text-[#D6C27A] max-w-none font-inter text-base leading-relaxed">
          <p className="mb-6 font-mono text-xs text-white/40 uppercase tracking-widest">Condiciones de Contratación</p>

          <p className="mb-4 text-lg text-white/80">
            Al implantar el sistema Evolvance Outbound AI Assistant en tu propia empresa aceptas estos Términos de Servicio de tipo industrial.
          </p>
          
          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">1. Estructura de Pagos B2B</h2>
          <p className="mb-4">Todos los planes (Launch, Growth, Scale) se estructuran en dos cuotas claras:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2 text-[rgba(255,255,255,0.72)]">
            <li><strong>Setup Estratégico ("One-time Fee"):</strong> Cobrado al inicio de la implantación, cubre el coste de la ingeniería base, integraciones CRM y desarrollo de los guiones pre-configurados.</li>
            <li><strong>Licencia Operativa Mensual ("Retainer"):</strong> Orientado a mantener activa la infraestructura (servidores de voz AI), la gestión del volumen de leads mensuales acordado, y el reentrenamiento de los algoritmos de objeciones.</li>
          </ul>
          
          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">2. Políticas de Overages (Excesos de Volumen)</h2>
          <p className="mb-4">Si una empresa excede el volumen de leads detallado en su suscripción en un determinado mes, se aplicarán tarifas de consumo adicional según volumen y canal, que se cargarán en el siguiente periodo de facturación a una tarifa reducida de usuario avanzado.</p>

          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">3. Garantías de Implantación</h2>
          <p className="mb-4">Evolvance Technologies se compromete a realizar la integración de los flujos de "Voz Saliente IA" y/o "Flujos de WhatsApp" de acuerdo al estándar de latencia y realismo definidos en la consultoría de inicio. No obstante, Evolvance no se responsabiliza de los resultados puramente comerciales o al de cierre final del humano, al ser factores ajenos a nuestro flujo de filtro (Triage inicial de T1 / T2).</p>

          <h2 className="text-2xl font-bold font-outfit mt-12 mb-4">4. Cancelación del Servicio</h2>
          <p className="mb-4">Cualquier Plan (Launch, Growth, Scale) puede ser cancelado en cualquier momento tras el cobro del Setup de Instalación y Finalización exitosa del primer mes de operación. Se requerirá un preaviso al correo corporativo de Evolvance con al menos 15 días de antecedencia respecto a la siguiente facturación de ciclo de uso natural mensual.</p>
        </div>
      </main>
      
      <footer className="bg-[#0D0D0D] border-t border-white/5 py-8 text-center text-sm font-mono text-white/40">
        <p>© {new Date().getFullYear()} Evolvance Technologies. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
