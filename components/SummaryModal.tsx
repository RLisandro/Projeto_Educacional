
import React, { useState, useEffect, useRef } from 'react';
import { summarizeArticle } from '../services/geminiService';
import type { Article } from '../types';
import { XIcon } from './icons/XIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface SummaryModalProps {
    isOpen: boolean;
    onClose: () => void;
    article: Article | null;
}

const SummaryModal: React.FC<SummaryModalProps> = ({ isOpen, onClose, article }) => {
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    useEffect(() => {
        if (isOpen && article) {
            setSummary('');
            setError('');
            setIsLoading(true);
            const generateSummary = async () => {
                try {
                    const response = await summarizeArticle(article);
                    setSummary(response);
                } catch (err) {
                    setError('Ocorreu um erro ao gerar o resumo. Tente novamente.');
                    console.error(err);
                } finally {
                    setIsLoading(false);
                }
            };
            generateSummary();
        }
    }, [isOpen, article]);

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-t-lg transition-colors duration-300">
                    <div className="flex items-center gap-3">
                        <SparklesIcon className="h-7 w-7 text-blue-700 dark:text-blue-400" />
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Resumo com IA</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>
                
                <div className="p-6 overflow-y-auto flex-grow bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
                    <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2">
                        Resumo de: <span className="text-blue-700 dark:text-blue-300">{article?.title}</span>
                    </h3>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-md border dark:border-gray-700 min-h-[150px] prose prose-sm dark:prose-invert max-w-none transition-colors duration-300">
                        {isLoading && (
                            <div className="flex items-center justify-center h-full space-x-3">
                                <LoaderIcon />
                                <span className="text-gray-600 dark:text-gray-400">Gerando resumo...</span>
                            </div>
                        )}
                        {error && <p className="text-red-500">{error}</p>}
                        {summary && <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{summary}</p>}
                    </div>
                </div>

                <footer className="p-4 bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 text-right rounded-b-lg transition-colors duration-300">
                    <button 
                        onClick={onClose}
                        className="bg-blue-700 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-800 transition-colors"
                    >
                        Fechar
                    </button>
                </footer>
            </div>
             {/* FIX: Replaced single quotes with backticks for multiline CSS string to fix parsing errors. */}
             <style>{`
                @keyframes fade-in-scale {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </div>
    );
};

export default SummaryModal;
