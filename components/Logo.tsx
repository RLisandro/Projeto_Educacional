
import React from 'react';

export const Logo: React.FC = () => {
    return (
        <a href="#" className="flex items-center gap-2.5 group" aria-label="Página inicial do EducaMais">
            <div className="relative">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                    <path 
                        d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" 
                        fill="currentColor"
                        className="text-blue-900 dark:text-blue-400"
                    />
                </svg>
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-amber-500 rounded-full border-2 border-white dark:border-slate-900"></div>
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                    Educa<span className="text-orange-500">Mais</span>
                    <span className="hidden xs:inline-block text-[8px] font-extrabold uppercase bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded tracking-widest">
                        Beta
                    </span>
                </span>
            </div>
        </a>
    );
};
