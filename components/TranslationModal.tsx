
import React, { useState, useEffect, useRef } from 'react';
import { translateText } from '../services/geminiService';
import { XIcon } from './icons/XIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { TranslateIcon } from './icons/TranslateIcon';

interface TranslationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const languages = [
    { code: 'auto', name: 'Detectar Idioma' },
    { code: 'pt', name: 'Português' },
    { code: 'en', name: 'Inglês' },
    { code: 'es', name: 'Espanhol' },
    { code: 'fr', name: 'Francês' },
    { code: 'de', name: 'Alemão' },
    { code: 'it', name: 'Italiano' },
];

const targetLanguages = languages.filter(lang => lang.code !== 'auto');


const TranslationModal: React.FC<TranslationModalProps> = ({ isOpen, onClose }) => {
    const [textToTranslate, setTextToTranslate] = useState('');
    const [sourceLang, setSourceLang] = useState('auto');
    const [targetLang, setTargetLang] = useState('en');
    const [translatedText, setTranslatedText] = useState('');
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
            setTextToTranslate('');
            setTranslatedText('');
            setError('');
            setIsLoading(false);
        }
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!textToTranslate.trim()) {
            setError('Por favor, insira um texto para traduzir.');
            return;
        }
        setIsLoading(true);
        setError('');
        setTranslatedText('');
        try {
            const response = await translateText(textToTranslate, sourceLang, targetLang);
            setTranslatedText(response);
        } catch (err) {
            setError('Ocorreu um erro ao gerar a tradução. Tente novamente.');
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
                        <TranslateIcon className="h-7 w-7 text-green-600 dark:text-green-400" />
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Tradutor com IA</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>

                <div className="p-6 flex-shrink-0">
                     <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="source-lang" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">De:</label>
                                <select id="source-lang" value={sourceLang} onChange={e => setSourceLang(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                    {languages.map(lang => <option key={lang.code} value={lang.code}>{lang.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="target-lang" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Para:</label>
                                <select id="target-lang" value={targetLang} onChange={e => setTargetLang(e.target.value)} className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500">
                                    {targetLanguages.map(lang => <option key={lang.code} value={lang.code}>{lang.name}</option>)}
                                </select>
                            </div>
                        </div>
                        
                        <div>
                            <label htmlFor="text-to-translate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Texto para traduzir
                            </label>
                            <textarea
                                id="text-to-translate"
                                value={textToTranslate}
                                onChange={(e) => setTextToTranslate(e.target.value)}
                                placeholder="Insira seu texto aqui..."
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md h-24 resize-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-green-700 transition-colors disabled:bg-green-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isLoading ? <><LoaderIcon /> Traduzindo...</> : 'Traduzir'}
                        </button>
                    </form>
                </div>
                
                <div className="p-6 overflow-y-auto flex-grow bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
                    <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2">Texto Traduzido:</h3>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-md border dark:border-gray-700 min-h-[100px] prose prose-sm dark:prose-invert max-w-none transition-colors duration-300">
                        {isLoading && (
                            <div className="space-y-3 animate-pulse">
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                            </div>
                        )}
                        {error && <p className="text-red-500">{error}</p>}
                        {translatedText && <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{translatedText}</p>}
                        {!isLoading && !translatedText && !error && <p className="text-gray-400">A tradução aparecerá aqui.</p>}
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

export default TranslationModal;
