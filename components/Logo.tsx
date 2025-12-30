
import React from 'react';

export const Logo: React.FC = () => {
    return (
        <a href="#" className="flex items-center gap-2 group" aria-label="Página inicial do Educação e Mais">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 transform group-hover:rotate-6 transition-transform duration-300">
                <defs>
                    <linearGradient id="logoGradientLight" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#ea580c" />
                    </linearGradient>
                    <linearGradient id="logoGradientDark" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                </defs>
                <path 
                    d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" 
                    className="fill-[url(#logoGradientLight)] dark:fill-[url(#logoGradientDark)]"
                />
            </svg>
            <span className="text-2xl font-bold text-gradient">
                Educação e Mais
            </span>
        </a>
    );
};
