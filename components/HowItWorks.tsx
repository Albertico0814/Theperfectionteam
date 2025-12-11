import React from 'react';
import { ClipboardList, Filter, PhoneOutgoing } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "1. Cuéntanos qué haces",
      description: "Registras tu empresa, servicios, zonas y tipos de proyectos que aceptas en nuestro formulario simple.",
      icon: <ClipboardList className="h-8 w-8 text-brand-blue" />,
    },
    {
      id: 2,
      title: "2. Buscamos y filtramos",
      description: "Nuestro sistema analiza cientos de oportunidades diariamente y las puntúa automáticamente según tu perfil.",
      icon: <Filter className="h-8 w-8 text-brand-orange" />,
    },
    {
      id: 3,
      title: "3. Recibes lo mejor",
      description: "Te enviamos proyectos listos para contactar. Incluso nuestro agente de voz puede llamar por ti para cerrar la cita.",
      icon: <PhoneOutgoing className="h-8 w-8 text-brand-blue" />,
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue mb-4">
            ¿Cómo funciona ConstruLead CRM?
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600">
            Tú te enfocas en construir. Nosotros nos encargamos de llenarte la agenda de proyectos.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="relative bg-white p-8 rounded-xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;