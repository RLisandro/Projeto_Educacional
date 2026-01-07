
import React, { useEffect } from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XIcon } from './icons/XIcon';

interface WelcomeToastProps {
    userName: string;
    onClose: () => void;
}

const WelcomeToast: React.FC<WelcomeToastProps> = ({ userName, onClose }) => {
    useEffect(() => {
        // Auto-close after 7 seconds for more visibility
        const timer = setTimeout(() => {
            onClose();
        }, 7000);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed top-24 right-4 z-50 animate-slide-in-right">
            <div className="bg-white dark:bg-slate-800 border-l-4 border-green-500 shadow-2xl rounded-r-2xl p-4 flex items-start gap-4 max-w-sm border border-gray-100 dark:border-slate-700">
                <div className="text-green-500 flex-shrink-0 mt-0.5">
                    <CheckCircleIcon className="h-7 w-7" />
                </div>
                <div className="flex-grow">
                    <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-800 dark:text-white text-sm uppercase tracking-wider">
                            Sucesso no Acesso
                        </h3>
                        <span className="text-[9px] font-black bg-amber-500 text-white px-1.5 py-0.5 rounded animate-pulse">BETA</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        Olá, <span className="font-bold text-blue-600 dark:text-blue-400">{userName}</span>! Explore nossas novas ferramentas.
                    </p>
                    <div className="mt-3 p-2 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-100 dark:border-amber-800/50">
                        <p className="text-[10px] text-amber-700 dark:text-amber-400 font-extrabold uppercase flex items-center gap-1.5">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            IMPORTANTE: Fase Beta
                        </p>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 leading-relaxed font-medium">
                            Novas funções podem surgir a qualquer momento. Ajude-nos reportando bugs!
                        </p>
                    </div>
                </div>
                <button 
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1"
                    aria-label="Fechar notificação"
                >
                    <XIcon className="h-4 w-4" />
                </button>
            </div>
            <style>{`
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .animate-slide-in-right {
                    animation: slideInRight 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                }
            `}</style>
        </div>
    );
};

export default WelcomeToast;
