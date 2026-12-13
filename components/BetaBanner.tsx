
import React, { useState, useEffect } from 'react';
import { XIcon } from './icons/XIcon';

const BetaBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Verifica se o usuário já fechou o banner nesta sessão/navegador
        const isDismissed = localStorage.getItem('betaBannerDismissed');
        if (!isDismissed) {
            setIsVisible(true);
        }
    }, []);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem('betaBannerDismissed', 'true');
    };

    if (!isVisible) return null;

    return (
        <div className="bg-gradient-to-r from-petroleo-800 via-emerald-700 to-purple-800 text-white py-2.5 px-4 relative z-[60] shadow-lg border-b border-white/10">
            <div className="container mx-auto flex items-center justify-center gap-3">
                <div className="hidden sm:flex bg-dourado-400 p-1.5 rounded-full shadow-lg shadow-dourado-500/30 animate-pulse">
                    <i className="fa-solid fa-flask-vial text-petroleo-900 text-[10px]"></i>
                </div>
                <p className="text-[10px] sm:text-xs font-bold text-center pr-8 sm:pr-0 tracking-wide">
                    <span className="bg-white text-emerald-900 px-2 py-0.5 rounded-full text-[9px] mr-2 shadow-sm uppercase font-black">Beta Teste</span>
                    Estamos em fase de desenvolvimento ativo. Algumas funções estão sendo otimizadas agora!
                </p>
                <button 
                    onClick={handleDismiss}
                    className="absolute right-4 top-1/2 -tranneutral-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-full p-1.5 transition-all active:scale-90"
                    aria-label="Fechar aviso"
                >
                    <XIcon className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
};

export default BetaBanner;
