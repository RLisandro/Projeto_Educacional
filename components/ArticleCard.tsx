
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
                <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md dark:shadow-none dark:border dark:border-neutral-700 overflow-hidden hover:shadow-xl dark:hover:border-petroleo-600 transition-all duration-300 transform sm:hover:scale-[1.03] h-full flex flex-col relative active:scale-[0.98] sm:active:scale-100">
                    <div className="relative overflow-hidden aspect-[16/9] sm:aspect-auto sm:h-48">
                        {/* Link da Imagem com slug dinâmico */}
                        <a href={articlePath} className="block w-full h-full" tabIndex={-1} aria-hidden="true">
                            <img 
                                src={images[currentIndex]} 
                                key={images[currentIndex]} // Force re-render for animation
                                className="w-full h-full object-cover sm:group-hover:scale-105 transition-transform duration-500 animate-fade-in"
                                alt={article.title}
                                loading="lazy"
                                decoding="async"
                            />
                        </a>
                        
                        <div className="absolute bottom-2 right-2 flex gap-2 z-10 md:opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <button
                                onClick={handleSummarizeClick}
                                className="bg-black/60 text-white p-2.5 rounded-full backdrop-blur-sm transform tranneutral-y-0 md:tranneutral-y-2 md:group-hover:tranneutral-y-0 transition-all duration-300 hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white"
                                aria-label="Resumir com IA"
                                title="Resumir com IA"
                            >
                               <SparklesIcon className="h-5 w-5" />
                            </button>
                            <button
                                onClick={handleShareClick}
                                className="bg-black/60 text-white p-2.5 rounded-full backdrop-blur-sm transform tranneutral-y-0 md:tranneutral-y-2 md:group-hover:tranneutral-y-0 transition-all duration-300 hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white"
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
                                    className="absolute left-2 top-1/2 -tranneutral-y-1/2 bg-black/50 text-white p-1 rounded-full md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white z-10"
                                    aria-label="Imagem anterior"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="absolute right-2 top-1/2 -tranneutral-y-1/2 bg-black/50 text-white p-1 rounded-full md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/75 focus:outline-none focus:ring-2 focus:ring-white z-10"
                                    aria-label="Próxima imagem"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </button>

                                <div className="absolute bottom-2 left-1/2 -tranneutral-x-1/2 flex space-x-1.5 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                    {images.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                setCurrentIndex(index);
                                            }}
                                            aria-label={`Ir para imagem ${index + 1}`}
                                            className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-colors ${
                                                currentIndex === index ? 'bg-white' : 'bg-white/50 hover:bg-white/75'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                    <div className="p-4 sm:p-5 flex flex-col flex-grow">
                        <div className="flex justify-between items-start gap-2">
                             <h3 className="font-bold text-base sm:text-lg text-petroleo-900 dark:text-petroleo-300 leading-snug">
                                {/* Title Link with dynamic slug */}
                                <a href={articlePath} className="hover:text-petroleo-700 dark:hover:text-petroleo-200 outline-none rounded active:underline">
                                    {article.title}
                                </a>
                            </h3>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-2 line-clamp-2 sm:line-clamp-3 mb-4">{article.summary}</p>
                        
                        {/* Read More Link with dynamic slug */}
                        <a 
                            href={articlePath} 
                            className="mt-auto inline-flex items-center text-petroleo-600 dark:text-stone-300 hover:text-petroleo-800 dark:hover:text-orange-300 font-bold text-xs sm:text-sm transition-colors group/link"
                            aria-label={`Leia mais sobre ${article.title}`}
                        >
                            LER ARTIGO
                            <span className="ml-1 transform group-hover/link:tranneutral-x-1 transition-transform">&rarr;</span>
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
