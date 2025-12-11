import React from 'react';
import { Star, Quote } from 'lucide-react';

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      name: "Carlos Rivera",
      role: "Dueño, Rivera Plumbing",
      quote: "Antes perdía horas en portales buscando proyectos. Ahora solo reviso los trabajos que ya vienen filtrados a mi celular.",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Mike Johnson",
      role: "Johnson HVAC Solutions",
      quote: "La calidad de los leads es superior. No son solo curiosos, son gente lista para empezar el trabajo. Mi facturación subió un 30%.",
      image: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      name: "Elena Torres",
      role: "Torres Remodeling",
      quote: "El sistema de filtrado es excelente. Solo me llegan trabajos de remodelación completa, justo lo que pedí en mi registro.",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-blue mb-4">
            Pensado para empresas de construcción reales
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-xl relative hover:shadow-md transition-shadow">
              <Quote className="absolute top-6 right-6 h-8 w-8 text-gray-200" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-brand-blue">{t.name}</h4>
                  <p className="text-gray-500 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;