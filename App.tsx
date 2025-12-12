import React, { useState } from 'react';
import Header from './components/Header';
import Publications from './components/Publications';
import About from './components/About';
import Team from './components/Team';
import Contact from './components/Contact';
import { LAB_NAME } from './constants';

function App() {
  const [currentView, setCurrentView] = useState('publications');

  const renderView = () => {
    switch (currentView) {
      case 'publications':
        return <Publications />;
      case 'about':
        return <About />;
      case 'team':
        return <Team />;
      case 'contact':
        return <Contact />;
      default:
        return <Publications />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Header currentView={currentView} onNavigate={setCurrentView} />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col">
        {renderView()}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {LAB_NAME}. Todos os direitos reservados.</p>
          {currentView === 'publications' && (
            <p className="mt-2 text-xs text-slate-400">
              Os links de acesso redirecionam para busca acadêmica externa para facilitar a localização dos arquivos originais.
            </p>
          )}
        </div>
      </footer>
    </div>
  );
}

export default App;