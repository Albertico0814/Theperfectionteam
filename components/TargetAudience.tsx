import React from 'react';
import { Wrench, Zap, Fan, BrickWall, Home, Hammer, TreePine, Paintbrush } from 'lucide-react';

const TargetAudience: React.FC = () => {
  const trades = [
    { name: "Plomería", icon: <Wrench /> },
    { name: "Electricidad", icon: <Zap /> },
    { name: "HVAC", icon: <Fan /> },
    { name: "Concreto", icon: <BrickWall /> },
    { name: "Roofing", icon: <Home /> },
    { name: "Handyman", icon: <Hammer /> },
    { name: "Landscaping", icon: <TreePine /> },
    { name: "Remodelaciones", icon: <Paintbrush /> },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-brand-blue mb-4">
            Ideal si tu empresa ofrece...
          </h2>
          <p className="text-gray-600">
            Nos adaptamos a tu tipo de trabajo, zona y tamaño de proyecto.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trades.map((trade, idx) => (
            <div key={idx} className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-center group border border-gray-100">
              <div className="w-12 h-12 bg-blue-50 text-brand-blue rounded-full flex items-center justify-center mb-3 group-hover:bg-brand-orange group-hover:text-white transition-colors">
                <div className="w-6 h-6 [&>svg]:w-full [&>svg]:h-full">
                  {trade.icon}
                </div>
              </div>
              <h3 className="font-bold text-gray-800">{trade.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;