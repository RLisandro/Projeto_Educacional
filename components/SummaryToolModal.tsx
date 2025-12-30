
import React, { useState, useEffect, useRef } from 'react';
import { summarizeText } from '../services/geminiService';
import { XIcon } from './icons/XIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface SummaryToolModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SummaryToolModal: React.FC<SummaryToolModalProps> = ({ isOpen, onClose }) => {
    const [textToSummarize, setTextToSummarize] = useState('');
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
        if (!isOpen) {
            setTextToSummarize('');
            setSummary('');
            setError('');
            setIsLoading(false);
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!textToSummarize.trim()) {
            setError('Por favor, insira um texto para resumir.');
            return;
        }
        setIsLoading(true);
        setError('');
        setSummary('');
        try {
            const response = await summarizeText(textToSummarize);
            setSummary(response);
        } catch (err) {
            setError('Ocorreu um erro ao gerar o resumo. Tente novamente.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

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
                        <SparklesIcon className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Ferramenta de Resumo IA</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="p-6 flex-shrink-0">
                    <label htmlFor="text-to-summarize" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Cole o texto que deseja resumir
                    </label>
                    <textarea
                        id="text-to-summarize"
                        value={textToSummarize}
                        onChange={(e) => setTextToSummarize(e.target.value)}
                        placeholder="Insira seu texto aqui..."
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md h-32 resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full mt-4 bg-indigo-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? <><LoaderIcon /> Resumindo...</> : 'Resumir Texto'}
                    </button>
                </form>
                
                <div className="p-6 overflow-y-auto flex-grow bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
                    <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2">Resumo Gerado:</h3>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-md border dark:border-gray-700 min-h-[100px] prose prose-sm dark:prose-invert max-w-none transition-colors duration-300">
                        {isLoading && (
                            <div className="space-y-3 animate-pulse">
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                            </div>
                        )}
                        {error && <p className="text-red-500">{error}</p>}
                        {summary && <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{summary}</p>}
                        {!isLoading && !summary && !error && <p className="text-gray-400">O resumo aparecerá aqui.</p>}
                    </div>
                </div>
            </div>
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

export default SummaryToolModal;
