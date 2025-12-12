import React from 'react';
import { Article } from '../types';
import { Download, ExternalLink, BookOpen, Calendar, User } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  // Since we don't have actual file URLs, we simulate a download/access link
  // by searching Google Scholar for the title.
  const searchUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(article.title)}`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all hover:shadow-md hover:border-laccos-300 group">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-laccos-600 uppercase tracking-wider">
            <span className="bg-laccos-50 px-2 py-1 rounded-md border border-laccos-100">
              {article.period}
            </span>
            <span className="flex items-center gap-1 text-slate-500">
              <Calendar size={12} />
              {article.year}
            </span>
          </div>
          
          <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-laccos-700 transition-colors">
            {article.title}
          </h3>
          
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <User size={16} className="mt-1 shrink-0 text-slate-400" />
            <p>{article.authors}</p>
          </div>

          <div className="flex items-start gap-2 text-sm text-slate-500 italic border-l-2 border-slate-200 pl-3">
            <BookOpen size={16} className="mt-1 shrink-0 text-slate-400" />
            <p>{article.journalData}</p>
          </div>
        </div>

        <div className="shrink-0 mt-4 md:mt-0">
          <a 
            href={searchUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-medium text-sm hover:bg-laccos-600 hover:text-white transition-all active:scale-95"
            title="Buscar artigo no Google Scholar"
          >
            <Download size={16} />
            <span>Acessar</span>
            <ExternalLink size={12} className="opacity-50" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;