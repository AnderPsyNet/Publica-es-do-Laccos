import React from 'react';
import { LAB_NAME, LAB_SUBTITLE } from '../constants';
import { Layers } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'publications', label: 'Publicações' },
    { id: 'about', label: 'Sobre' },
    { id: 'team', label: 'Equipe' },
    { id: 'contact', label: 'Contato' },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => onNavigate('publications')}
        >
          <div className="w-10 h-10 bg-laccos-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-laccos-200">
            <Layers size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">
              {LAB_NAME}
            </h1>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {LAB_SUBTITLE}
            </p>
          </div>
        </div>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === item.id 
                  ? 'bg-laccos-50 text-laccos-700' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Mobile Nav */}
      <div className="md:hidden border-t border-slate-100 overflow-x-auto no-scrollbar">
        <div className="flex px-4 py-2 gap-2 min-w-max">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                currentView === item.id 
                  ? 'bg-laccos-50 text-laccos-700 border border-laccos-100' 
                  : 'text-slate-600 border border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;