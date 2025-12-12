import React, { useState, useMemo, useEffect } from 'react';
import ArticleCard from './ArticleCard';
import { RAW_ARTICLE_DATA } from '../constants';
import { parseArticleData, getUniquePeriods } from '../utils/parser';
import { Article, PeriodFilter } from '../types';
import { Search, Filter, BookX, ArrowUp } from 'lucide-react';

const Publications: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [periods, setPeriods] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodFilter>('TODOS');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Initialize Data
  useEffect(() => {
    // Simulate a small loading delay for better UX feel
    const timer = setTimeout(() => {
      const parsed = parseArticleData(RAW_ARTICLE_DATA);
      setArticles(parsed);
      setPeriods(getUniquePeriods(parsed));
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Handle Scroll to Top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter Logic
  const filteredArticles = useMemo(() => {
    return articles.filter(article => {
      const matchesPeriod = selectedPeriod === 'TODOS' || article.period === selectedPeriod;
      const term = searchTerm.toLowerCase();
      const matchesSearch = 
        article.title.toLowerCase().includes(term) || 
        article.authors.toLowerCase().includes(term) ||
        article.year.includes(term) ||
        article.journalData.toLowerCase().includes(term);
      
      return matchesPeriod && matchesSearch;
    });
  }, [articles, selectedPeriod, searchTerm]);

  return (
    <div className="w-full animate-fadeIn">
      {/* Intro Section */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Repositório de Artigos</h2>
        <p className="text-slate-600">
          Explore a produção científica do laboratório. Utilize os filtros abaixo para encontrar publicações por período ou palavras-chave.
        </p>
      </div>

      {/* Controls Section (Sticky on Mobile) */}
      <div className="sticky top-20 z-40 bg-slate-50/95 backdrop-blur-sm py-4 mb-8 border-b border-slate-200">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar por título, autor ou ano..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-laccos-500 focus:border-laccos-500 sm:text-sm shadow-sm transition-all"
            />
          </div>

          {/* Period Filter */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            <Filter size={18} className="text-slate-500 shrink-0 hidden md:block" />
            <button
              onClick={() => setSelectedPeriod('TODOS')}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedPeriod === 'TODOS'
                  ? 'bg-laccos-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Todos
            </button>
            {periods.map(period => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedPeriod === period
                    ? 'bg-laccos-600 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-laccos-600"></div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="text-sm text-slate-500 mb-2">
            Mostrando {filteredArticles.length} publicações
          </div>
          
          {filteredArticles.length > 0 ? (
            <div className="grid gap-6">
              {filteredArticles.map(article => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
              <BookX size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="text-lg font-medium text-slate-900">Nenhum artigo encontrado</h3>
              <p className="text-slate-500">Tente ajustar seus termos de busca ou filtros.</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedPeriod('TODOS');}}
                className="mt-4 text-laccos-600 hover:text-laccos-800 font-medium text-sm"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      )}

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 bg-laccos-600 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-laccos-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-laccos-500 ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Voltar ao topo"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default Publications;