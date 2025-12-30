
import React from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { TranslateIcon } from './icons/TranslateIcon';

interface AIToolsCardProps {
    onChatbotClick: () => void;
    onSummaryClick: () => void;
    onTranslateClick: () => void;
}

const AIToolsCard: React.FC<AIToolsCardProps> = ({ onChatbotClick, onSummaryClick, onTranslateClick }) => {
    return (
        <section className="bg-gradient-to-br from-blue-50 via-gray-50 to-orange-50 dark:from-slate-800 dark:via-slate-900 dark:to-gray-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Potencialize seus Estudos com a Nossa <span className="text-gradient">Central de IA</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Use nossas ferramentas inteligentes para tirar dúvidas, resumir textos e traduzir conteúdos.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                {/* Chat Tira-Dúvidas */}
                <div className="bg-white dark:bg-slate-800/50 p-4 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-300 flex flex-col items-center">
                    <BrainCircuitIcon className="h-10 w-10 text-blue-600 dark:text-blue-400 mb-3" />
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Chat Tira-Dúvidas</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 my-2 flex-grow">
                        Faça perguntas sobre qualquer matéria e obtenha respostas instantâneas.
                    </p>
                    <button 
                        onClick={onChatbotClick} 
                        className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold text-sm hover:bg-blue-700 transition-colors"
                    >
                        Abrir Ferramenta
                    </button>
                </div>

                {/* Resumo de Textos */}
                <div className="bg-white dark:bg-slate-800/50 p-4 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-300 flex flex-col items-center">
                    <SparklesIcon className="h-10 w-10 text-indigo-600 dark:text-indigo-400 mb-3" />
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Resumo de Textos</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 my-2 flex-grow">
                        Cole qualquer texto e receba um resumo conciso e claro em segundos.
                    </p>
                    <button 
                        onClick={onSummaryClick}
                        className="mt-4 w-full bg-indigo-600 text-white py-2 px-4 rounded-md font-semibold text-sm hover:bg-indigo-700 transition-colors"
                    >
                        Abrir Ferramenta
                    </button>
                </div>

                {/* Tradutor Inteligente */}
                <div className="bg-white dark:bg-slate-800/50 p-4 rounded-lg border border-gray-200 dark:border-slate-700 hover:shadow-lg hover:border-green-400 dark:hover:border-green-500 transition-all duration-300 flex flex-col items-center">
                    <TranslateIcon className="h-10 w-10 text-green-600 dark:text-green-400 mb-3" />
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">Tradutor Inteligente</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 my-2 flex-grow">
                        Traduza materiais de estudo entre diversos idiomas com precisão.
                    </p>
                    <button 
                        onClick={onTranslateClick}
                        className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded-md font-semibold text-sm hover:bg-green-700 transition-colors"
                    >
                        Abrir Ferramenta
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AIToolsCard;
