
import React from 'react';
import type { Subject, ContentCategory } from '../types';

interface NavbarProps {
    subjects: Subject[];
    selectedSubject: string;
    onSubjectSelect: (subjectName: string) => void;
    onNavLinkClick: (category: ContentCategory) => void;
}

const Navbar: React.FC<NavbarProps> = ({ subjects, selectedSubject, onSubjectSelect, onNavLinkClick }) => {
    const navLinks: { name: ContentCategory; icon: string }[] = [
        { name: 'Exercícios', icon: 'fa-solid fa-pencil-alt' },
        { name: 'Vídeo Aulas', icon: 'fa-solid fa-video' },
        { name: 'PDFs', icon: 'fa-solid fa-file-pdf' },
        { name: 'Apresentação', icon: 'fa-solid fa-person-chalkboard' },
        { name: 'ENEM', icon: 'fa-solid fa-graduation-cap' },
    ];

    return (
        <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-16 z-30 shadow-sm transition-all duration-300">
            <div className="container mx-auto px-4 lg:px-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3 sm:py-4">
                    
                    {/* Disciplinas */}
                    <div className="flex items-center gap-3 relative group">
                        <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 whitespace-nowrap">Matérias</span>
                        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar scroll-mask pb-1 -mx-2 px-2 sm:mx-0 sm:px-0">
                            {subjects.map((subject) => {
                                const isActive = selectedSubject === subject.name;
                                return (
                                    <button
                                        key={subject.name}
                                        onClick={() => onSubjectSelect(subject.name)}
                                        className={`px-5 py-2 sm:py-1.5 rounded-full text-xs font-bold transition-all duration-200 border relative whitespace-nowrap active:scale-95 touch-manipulation ${
                                            isActive 
                                            ? 'bg-blue-900 border-blue-900 text-white dark:bg-blue-600 dark:border-blue-600 shadow-md' 
                                            : 'bg-slate-50 border-slate-100 text-slate-500 hover:text-blue-900 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:text-white'
                                        }`}
                                    >
                                        {subject.name}
                                        {isActive && (
                                            <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-amber-400 rounded-full sm:hidden"></span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Recursos */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-mask -mx-2 px-2 sm:mx-0 sm:px-0 border-t border-slate-100 dark:border-slate-800 pt-3 md:pt-0 md:border-t-0">
                        <div className="flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => onNavLinkClick(link.name)}
                                    className="flex items-center gap-2 px-4 py-2 sm:px-3 sm:py-1.5 rounded-lg text-[11px] font-bold text-slate-500 hover:text-blue-900 dark:text-slate-400 dark:hover:text-amber-400 transition-all group whitespace-nowrap active:bg-slate-50 dark:active:bg-slate-800"
                                >
                                    <i className={`${link.icon} opacity-40 group-hover:opacity-100 group-hover:text-amber-500 group-active:opacity-100`}></i>
                                    {link.name}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
