
import React, { useState, MouseEvent } from 'react';
import type { Article } from '../types';
import ShareModal from './ShareModal';
import { ShareIcon } from './icons/ShareIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ArticleCardProps {
    article: Article;
    onRequestSummary: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onRequestSummary }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    // Normalize imageUrl to always be an array
    const images = Array.isArray(article.imageUrl) ? article.imageUrl : [article.imageUrl];

    const handlePrev = (e: MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setCurrentIndex(prevIndex => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
    };

    const handleNext = (e: MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setCurrentIndex(prevIndex => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
    };

    // Gera um slug dinâmico a partir do título para URLs amigáveis (SEO)
    const slug = article.title
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove acentos
        .replace(/[\s:]+/g, '-') // Substitui espaços e dois pontos por hífen
        .replace(/[^a-z0-9-]/g, '') // Remove caracteres não alfanuméricos
        .replace(/--+/g, '-') // Remove hífens duplicados
        .replace(/^-+|-+$/g, ''); // Remove hífens do início e fim

    // Constrói o caminho da URL dinâmica
    const articlePath = `/artigo/${slug}`;
    
    // URL completa para compartilhamento
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const fullArticleUrl = `${origin}${articlePath}`;

    const handleShareClick = (e: MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        setIsShareModalOpen(true);
    };

    const handleSummarizeClick = (e: MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        onRequestSummary(article);
    };


    return (
        <>
            <div className="block group h-full">
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md dark:shadow-none dark:border dark:border-slate-700 overflow-hidden hover:shadow-xl dark:hover:border-blue-600 transition-all duration-300 transform hover:scale-[1.03] h-full flex flex-col relative">
                    <div className="relative overflow-hidden">
                        {/* Link da Imagem com slug dinâmico */}
                        <a href={articlePath} className="block w-full h-40 sm:h-48" tabIndex={-1} aria-hidden="true">
                            <img 
                                src={images[currentIndex]} 
                                key={images[currentIndex]} // Force re-render for animation
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 animate-fade-in"
                                alt={article.title}
                                loading="lazy"
                                decoding="async"
                            />
                        </a>
                        
                        <div className="absolute bottom-2 right-2 flex gap-2 z-10">
                            <button
                                onClick={handleSummarizeClick}
                                className="bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white"
                                aria-label="Resumir com IA"
                                title="Resumir com IA"
                            >
                               <SparklesIcon className="h-5 w-5" />
                            </button>
                            <button
                                onClick={handleShareClick}
                                className="bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white"
                                aria-label="Compartilhar artigo"
                                title="Compartilhar artigo"
                            >
                               <ShareIcon className="h-5 w-5" />
                            </button>
                        </div>
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={handlePrev}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white z-10"
                                    aria-label="Imagem anterior"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white z-10"
                                    aria-label="Próxima imagem"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </button>

                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                    {images.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                setCurrentIndex(index);
                                            }}
                                            aria-label={`Ir para imagem ${index + 1}`}
                                            className={`w-2 h-2 rounded-full transition-colors ${
                                                currentIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white/75'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                        <h3 className="font-bold text-base sm:text-lg text-blue-800 dark:text-blue-300 transition-colors">
                            {/* Title Link with dynamic slug */}
                            <a href={articlePath} className="hover:text-blue-600 dark:hover:text-blue-200 hover:underline decoration-2 underline-offset-2 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded">
                                {article.title}
                            </a>
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 line-clamp-3 mb-4">{article.summary}</p>
                        
                        {/* Read More Link with dynamic slug */}
                        <a 
                            href={articlePath} 
                            className="mt-auto inline-flex items-center text-blue-600 dark:text-orange-400 hover:text-blue-800 dark:hover:text-orange-300 font-semibold text-sm transition-colors group/link"
                            aria-label={`Leia mais sobre ${article.title}`}
                        >
                            Leia mais 
                            <span className="ml-1 transform group-hover/link:translate-x-1 transition-transform">&rarr;</span>
                        </a>
                    </div>
                </div>
            </div>
            <ShareModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                title={article.title}
                url={fullArticleUrl}
            />
        </>
    );
};

export default ArticleCard;
