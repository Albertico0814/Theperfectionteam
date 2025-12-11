import React from 'react';
import { Clock, Target, PhoneOff, Bot, LayoutDashboard, Hammer } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      title: "Ahorra Tiempo",
      description: "Más proyectos sin perder horas buscando en internet o redes sociales.",
      icon: <Clock className="h-6 w-6" />
    },
    {
      title: "Filtro Inteligente",
      description: "Oportunidades filtradas estrictamente según tu zona y especialidad.",
      icon: <Target className="h-6 w-6" />
    },
    {
      title: "Contactos Serios",
      description: "Menos llamadas basura, más contactos con intención real de contratar.",
      icon: <PhoneOff className="h-6 w-6" />
    },
    {
      title: "Agente de Voz",
      description: "Tecnología que puede llamar por ti a los prospectos para agendar citas.",
      icon: <Bot className="h-6 w-6" />
    },
    {
      title: "Panel Centralizado",
      description: "Vista clara de todas tus oportunidades y estados en un solo lugar.",
      icon: <LayoutDashboard className="h-6 w-6" />
    },
    {
      title: "Multiservicio",
      description: "Ideal para plomeros, electricistas, HVAC, concreto, roofing y más.",
      icon: <Hammer className="h-6 w-6" />
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-brand-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
              ¿Qué ganas con nuestro sistema?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Una herramienta diseñada por y para profesionales de la construcción que quieren crecer.
            </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-brand-blueLight p-8 rounded-lg border border-gray-700 hover:border-brand-orange transition-colors group">
              <div className="text-brand-orange mb-4 p-3 bg-brand-blue rounded-md inline-block">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{benefit.title}</h3>
              <p className="text-gray-400">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;