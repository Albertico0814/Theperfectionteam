import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "¿Tengo que pagar por registrarme?",
      answer: "No, el registro inicial para que analicemos tu perfil es completamente gratuito. Queremos asegurarnos de que hay oportunidades en tu zona antes de hablar de costos."
    },
    {
      question: "¿Cómo consiguen las oportunidades?",
      answer: "Utilizamos un sistema avanzado de marketing digital y alianzas con inmobiliarias y administradores de propiedades para captar dueños de casas y negocios que necesitan reparaciones o remodelaciones activamente."
    },
    {
      question: "¿En qué zonas trabajan?",
      answer: "Operamos a nivel nacional en Estados Unidos, pero la disponibilidad de proyectos depende de la demanda en tu código postal específico. Al registrarte te confirmaremos la disponibilidad."
    },
    {
      question: "¿Puedo pausar el envío de trabajos si estoy lleno?",
      answer: "Sí, totalmente. Tienes control total. Si tu agenda está llena, puedes pausar las notificaciones y reactivarlas cuando necesites más trabajo."
    },
    {
      question: "¿Puedo elegir qué tipos de proyectos quiero?",
      answer: "Exacto. Si solo haces techos (roofing) o solo haces cocinas, configuramos tu perfil para que no te lleguen cosas que no te interesan."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-brand-blue text-center mb-12">
          Preguntas Frecuentes
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
              <button 
                className="w-full flex justify-between items-center p-5 bg-white hover:bg-gray-50 transition-colors text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-gray-800 text-lg">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-gray-500" /> : <ChevronDown className="text-gray-500" />}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;