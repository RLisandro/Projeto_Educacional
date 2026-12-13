
import React, { useState } from 'react';
import type { Article } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface FeaturedArticleProps {
    article: Article;
    onRequestSummary: (article: Article) => void;
}

const FeaturedArticle: React.FC<FeaturedArticleProps> = ({ article, onRequestSummary }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    const handleSummarizeClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onRequestSummary(article);
    };

    return (
        <div className="relative h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden shadow-lg group cursor-pointer">
            <img 
                src={Array.isArray(article.imageUrl) ? article.imageUrl[0] : article.imageUrl} 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500 ease-in-out" 
                alt={article.title}
                decoding="async"
                onLoad={() => setIsLoaded(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
            <div 
                className={`absolute bottom-0 p-4 sm:p-6 w-full text-white transition-all duration-700 ease-in-out ${isLoaded ? 'opacity-100 tranneutral-y-0' : 'opacity-0 tranneutral-y-4'}`}
            >
                {article.category && (
                    <span className="bg-red-600 px-2 py-1 text-xs font-bold rounded shadow-md">{article.category}</span>
                )}
                <h2 className="text-lg sm:text-2xl md:text-3xl font-bold mt-2 [text-shadow:_0_2px_4px_rgb(0_0_0_/_50%)]">{article.title}</h2>
                <p className="mt-2 text-gray-200 hidden sm:block [text-shadow:_0_1px_3px_rgb(0_0_0_/_50%)]">{article.summary}</p>
                <button
                    onClick={handleSummarizeClick}
                    className="mt-4 flex items-center gap-2 bg-terracota-600/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-terracota-500 transition-all duration-300"
                    aria-label={`Resumir com IA: ${article.title}`}
                >
                    <SparklesIcon className="h-5 w-5" />
                    Resumir com IA
                </button>
            </div>
        </div>
    );
};

export default FeaturedArticle;
