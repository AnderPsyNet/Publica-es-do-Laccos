import React from 'react';
import { MapPin, Instagram, School, Building2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900">Sobre</h2>
        <p className="text-slate-500 mt-2">Informações institucionais e localização</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Institution */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-laccos-50 flex items-center justify-center shrink-0 text-laccos-600">
              <School size={20} />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-slate-900">Instituição</h3>
              <p className="text-slate-700 leading-relaxed">
                Laboratório de Psicologia Social da Comunicação e Cognição
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Universidade Federal de Santa Catarina – Centro de Filosofia e Ciências Humanas – Departamento de Psicologia
              </p>
            </div>
          </div>

          <div className="h-px bg-slate-100 w-full" />

          {/* Address */}
          <div className="flex items-start gap-4">
             <div className="w-10 h-10 rounded-full bg-laccos-50 flex items-center justify-center shrink-0 text-laccos-600">
              <MapPin size={20} />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-slate-900">Localização</h3>
              <p className="text-slate-700 leading-relaxed">
                Bloco E – 5º andar
              </p>
              <p className="text-slate-600 text-sm">
                Campus Universitário Trindade
              </p>
              <p className="text-slate-600 text-sm">
                CEP: 88.040-900 – Florianópolis – SC
              </p>
            </div>
          </div>

          <div className="h-px bg-slate-100 w-full" />

          {/* Social */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-laccos-50 flex items-center justify-center shrink-0 text-laccos-600">
              <Instagram size={20} />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-slate-900">Redes Sociais</h3>
              <a 
                href="https://instagram.com/laccos.ufsc" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-laccos-600 hover:text-laccos-800 font-medium inline-flex items-center gap-1 group"
              >
                @laccos.ufsc
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;