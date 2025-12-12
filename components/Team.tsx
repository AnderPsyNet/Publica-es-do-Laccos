import React from 'react';
import { Code2, UserCircle } from 'lucide-react';

const Team: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Equipe</h2>
        <p className="text-slate-500 mt-2">Créditos de desenvolvimento</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center">
        <div className="w-20 h-20 mx-auto bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
          <UserCircle size={48} />
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-2">Desenvolvimento</h3>
        
        <div className="flex items-center justify-center gap-2 text-slate-600 mb-6">
          <Code2 size={16} />
          <span className="text-sm font-medium uppercase tracking-wider text-slate-400">Tech & Design</span>
        </div>

        <div className="p-4 bg-laccos-50 rounded-lg inline-block border border-laccos-100">
          <p className="text-laccos-800 font-semibold">
            Desenvolvido por Anderson da Silveira
          </p>
        </div>
      </div>
    </div>
  );
};

export default Team;