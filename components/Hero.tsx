import React from 'react';
import { ArrowRight, CheckCircle2, Phone, Calendar, Hammer } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-brand-gray/50">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-brand-blue tracking-tight leading-tight mb-6">
              Te conseguimos trabajos de construcción <span className="text-brand-orange">listos para empezar</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Deja de perder horas buscando proyectos. Nosotros buscamos, analizamos y te enviamos oportunidades reales que encajan con tu empresa.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a 
                href="#registration-form"
                className="inline-flex justify-center items-center px-8 py-4 bg-brand-blue text-white font-bold rounded-md shadow-lg hover:bg-brand-blueLight transition-all text-lg"
              >
                Registrar mi empresa gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-brand-orange" />
                <span>Sin contratos forzosos</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-brand-orange" />
                <span>Leads verificados</span>
              </div>
            </div>
          </div>

          {/* Right Content - Mockup */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none perspective-1000">
             <div className="relative bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                {/* Mock Header */}
                <div className="bg-brand-blue p-4 flex items-center justify-between">
                  <span className="text-white font-bold flex items-center gap-2">
                    <Hammer className="h-4 w-4 text-brand-orange" /> Panel de Oportunidades
                  </span>
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>

                {/* Mock List */}
                <div className="p-4 space-y-3 bg-gray-50">
                   {/* Item 1 */}
                   <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700">NUEVO</span>
                          <span className="font-bold text-gray-800">Remodelación Cocina</span>
                        </div>
                        <p className="text-xs text-gray-500">Miami, FL • Presupuesto: $25k - $35k</p>
                      </div>
                      <button className="p-2 bg-brand-orange/10 text-brand-orange rounded-full hover:bg-brand-orange hover:text-white transition-colors">
                        <Phone className="h-4 w-4" />
                      </button>
                   </div>

                   {/* Item 2 */}
                   <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700">ANALIZADO</span>
                          <span className="font-bold text-gray-800">Instalación Eléctrica</span>
                        </div>
                        <p className="text-xs text-gray-500">Orlando, FL • Comercial</p>
                      </div>
                      <button className="p-2 bg-brand-blue/10 text-brand-blue rounded-full">
                        <Calendar className="h-4 w-4" />
                      </button>
                   </div>

                   {/* Item 3 */}
                   <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-center justify-between opacity-75">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-600">PENDIENTE</span>
                          <span className="font-bold text-gray-800">Reparación HVAC</span>
                        </div>
                        <p className="text-xs text-gray-500">Tampa, FL • Residencial</p>
                      </div>
                      <button className="p-2 bg-gray-100 text-gray-400 rounded-full">
                        <Phone className="h-4 w-4" />
                      </button>
                   </div>
                </div>
                
                <div className="bg-gray-50 px-4 py-3 text-center border-t border-gray-200">
                  <p className="text-xs text-gray-400">Actualizado hace 5 minutos...</p>
                </div>
             </div>

             {/* Floating badge */}
             <div className="absolute -bottom-4 -right-4 bg-brand-orange text-white p-4 rounded-lg shadow-xl font-bold">
               <span className="block text-2xl">15+</span>
               <span className="text-xs uppercase opacity-90">Nuevos trabajos hoy</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;