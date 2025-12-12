import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
       <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Contato</h2>
        <p className="text-slate-500 mt-2">Fale conosco</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="grid gap-6 md:grid-cols-1">
          <a 
            href="https://instagram.com/laccos.ufsc"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-laccos-200 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-pink-600 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
              <Instagram size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Instagram</p>
              <p className="text-lg font-semibold text-slate-900 group-hover:text-laccos-600 transition-colors">
                @laccos.ufsc
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;