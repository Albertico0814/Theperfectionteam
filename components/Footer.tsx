import React from 'react';
import { HardHat, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white p-1.5 rounded-md">
                <HardHat className="h-5 w-5 text-brand-orange" />
              </div>
              <span className="font-bold text-xl text-white">ConstruLead CRM</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Plataforma líder de generación y gestión de oportunidades para empresas de construcción en USA.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Empresa</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-orange transition-colors">Sobre Nosotros</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-orange transition-colors">Cómo Funciona</a></li>
              <li><a href="#testimonials" className="hover:text-brand-orange transition-colors">Historias de Éxito</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Legal</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-brand-orange transition-colors">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Uso de Datos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-white">Contacto</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>soporte@construlead.com</li>
              <li>1-800-CONSTRU-LEAD</li>
              <li className="pt-2">
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5"/></a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5"/></a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5"/></a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} ConstruLead CRM. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;