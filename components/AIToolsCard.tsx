
import React from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { TranslateIcon } from './icons/TranslateIcon';

interface AIToolsCardProps {
    onChatbotClick: () => void;
    onSummaryClick: () => void;
    onTranslateClick: () => void;
    onCorrectorClick: () => void;
}

const AIToolsCard: React.FC<AIToolsCardProps> = ({ onChatbotClick, onSummaryClick, onTranslateClick, onCorrectorClick }) => {
    return (
        <section className="bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden relative">
            {/* Elemento Decorativo Discreto */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-petroleo-50 dark:bg-petroleo-900/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            
            <div className="text-center mb-12 relative z-10">
                <span className="inline-block px-3 py-1 bg-dourado-50 dark:bg-dourado-900/20 text-dourado-600 dark:text-dourado-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md border border-dourado-100 dark:border-dourado-800/50">
                    IA Educativa
                </span>
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mt-4 tracking-tight">
                    Recursos de Inteligência Acadêmica
                </h2>
                <p className="text-neutral-500 dark:text-neutral-400 mt-2 max-w-xl mx-auto text-sm">
                    Aperfeiçoe seus estudos com ferramentas de processamento de linguagem.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {/* Chatbot */}
                <div className="premium-card p-6 rounded-2xl flex flex-col items-center text-center group">
                    <div className="w-12 h-12 bg-petroleo-50 dark:bg-neutral-800 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                        <BrainCircuitIcon className="h-6 w-6 text-petroleo-900 dark:text-petroleo-400" />
                    </div>
                    <h3 className="font-bold text-base text-neutral-900 dark:text-white">EducaBot</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 flex-grow leading-relaxed">
                        Tire dúvidas específicas sobre qualquer tópico das disciplinas.
                    </p>
                    <button 
                        onClick={onChatbotClick} 
                        className="mt-6 w-full py-2.5 bg-terracota-700 dark:bg-terracota-600 text-white rounded-xl font-bold text-xs hover:bg-dourado-500 hover:text-terracota-950 transition-all shadow-sm"
                    >
                        Iniciar Conversa
                    </button>
                </div>

                {/* Resumo */}
                <div className="premium-card p-6 rounded-2xl flex flex-col items-center text-center group">
                    <div className="w-12 h-12 bg-petroleo-50 dark:bg-neutral-800 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                        <SparklesIcon className="h-6 w-6 text-petroleo-900 dark:text-petroleo-400" />
                    </div>
                    <h3 className="font-bold text-base text-neutral-900 dark:text-white">Síntese de Texto</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 flex-grow leading-relaxed">
                        Gere resumos executivos de artigos e materiais densos.
                    </p>
                    <button 
                        onClick={onSummaryClick}
                        className="mt-6 w-full py-2.5 bg-terracota-700 dark:bg-terracota-600 text-white rounded-xl font-bold text-xs hover:bg-dourado-500 hover:text-terracota-950 transition-all shadow-sm"
                    >
                        Resumir Agora
                    </button>
                </div>

                {/* Tradutor */}
                <div className="premium-card p-6 rounded-2xl flex flex-col items-center text-center group">
                    <div className="w-12 h-12 bg-petroleo-50 dark:bg-neutral-800 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                        <TranslateIcon className="h-6 w-6 text-petroleo-900 dark:text-petroleo-400" />
                    </div>
                    <h3 className="font-bold text-base text-neutral-900 dark:text-white">Tradução Inteligente</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 flex-grow leading-relaxed">
                        Tradutor focado em termos técnicos e contexto acadêmico.
                    </p>
                    <button 
                        onClick={onTranslateClick}
                        className="mt-6 w-full py-2.5 bg-terracota-700 dark:bg-terracota-600 text-white rounded-xl font-bold text-xs hover:bg-dourado-500 hover:text-terracota-950 transition-all shadow-sm"
                    >
                        Traduzir Texto
                    </button>
                </div>

                {/* Corretor Automático Gratuito */}
                <div className="premium-card p-6 rounded-2xl flex flex-col items-center text-center group">
                    <div className="w-12 h-12 bg-petroleo-50 dark:bg-neutral-800 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                        <SparklesIcon className="h-6 w-6 text-petroleo-900 dark:text-petroleo-400" />
                    </div>
                    <h3 className="font-bold text-base text-neutral-900 dark:text-white">Corretor Automático</h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 flex-grow leading-relaxed">
                        Corrija ortografia, pontuação e maiúsculas/minúsculas gratuitamente.
                    </p>
                    <button 
                        onClick={onCorrectorClick}
                        className="mt-6 w-full py-2.5 bg-terracota-700 dark:bg-terracota-600 text-white rounded-xl font-bold text-xs hover:bg-petroleo-600 dark:hover:bg-petroleo-500 transition-all shadow-sm"
                    >
                        Corrigir Texto
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AIToolsCard;
