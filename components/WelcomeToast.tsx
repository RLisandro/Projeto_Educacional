
import React, { useEffect } from 'react';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XIcon } from './icons/XIcon';

interface WelcomeToastProps {
    userName: string;
    onClose: () => void;
}

const WelcomeToast: React.FC<WelcomeToastProps> = ({ userName, onClose }) => {
    useEffect(() => {
        // Auto-close after 5 seconds
        const timer = setTimeout(() => {
            onClose();
        }, 5000);

        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed top-24 right-4 z-50 animate-slide-in-right">
            <div className="bg-white dark:bg-slate-800 border-l-4 border-green-500 shadow-xl rounded-r-lg p-4 flex items-start gap-3 max-w-sm">
                <div className="text-green-500 flex-shrink-0 mt-0.5">
                    <CheckCircleIcon className="h-6 w-6" />
                </div>
                <div className="flex-grow">
                    <h3 className="font-bold text-gray-800 dark:text-white text-sm uppercase tracking-wide">
                        Bem-vindo(a)!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        Olá, <span className="font-semibold text-blue-600 dark:text-blue-400">{userName}</span>! É ótimo ter você aqui estudando conosco.
                    </p>
                </div>
                <button 
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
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
                    animation: slideInRight 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default WelcomeToast;
