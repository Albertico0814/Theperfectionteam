import React, { useState } from 'react';
import { Menu, X, HardHat } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-brand-blue p-2 rounded-lg">
              <HardHat className="h-6 w-6 text-brand-orange" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl tracking-tight text-brand-blue leading-none">
                ConstruLead
              </span>
              <span className="font-medium text-[10px] tracking-wider text-gray-500 uppercase">
                CRM
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#how-it-works" className="text-gray-600 hover:text-brand-blue font-medium transition-colors text-sm">Cómo funciona</a>
            <a href="#benefits" className="text-gray-600 hover:text-brand-blue font-medium transition-colors text-sm">Beneficios</a>
            <a href="#testimonials" className="text-gray-600 hover:text-brand-blue font-medium transition-colors text-sm">Testimonios</a>
            <a 
              href="#registration-form" 
              className="bg-brand-orange text-white px-5 py-2.5 rounded-md font-bold hover:bg-brand-orangeHover transition-all shadow-md text-sm"
            >
              Registrar Empresa
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-brand-blue hover:text-brand-orange focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl z-50">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col">
            <a 
              href="#how-it-works" 
              className="block px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Cómo funciona
            </a>
            <a 
              href="#benefits" 
              className="block px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Beneficios
            </a>
            <a 
              href="#testimonials" 
              className="block px-3 py-3 text-gray-700 hover:bg-gray-50 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Testimonios
            </a>
            <a 
              href="#registration-form" 
              className="block px-3 py-3 mt-2 text-center bg-brand-orange text-white rounded-md font-bold"
              onClick={() => setIsOpen(false)}
            >
              Registrar Empresa
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;