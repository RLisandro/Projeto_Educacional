
import React from 'react';
import type { Subject, ContentCategory } from '../types';

interface NavbarProps {
    subjects: Subject[];
    selectedSubject: string;
    onSubjectSelect: (subjectName: string) => void;
    onNavLinkClick: (category: ContentCategory) => void;
}

const Navbar: React.FC<NavbarProps> = ({ subjects, selectedSubject, onSubjectSelect, onNavLinkClick }) => {
    const navLinks: { name: ContentCategory; icon: string; color: string; border: string; hoverBg: string }[] = [
        { name: 'Exercícios', icon: 'fa-solid fa-pencil-alt', color: 'text-yellow-700 dark:text-yellow-400', border: 'border-yellow-200 dark:border-yellow-900', hoverBg: 'hover:bg-yellow-50 dark:hover:bg-yellow-900/20' },
        { name: 'Vídeo Aulas', icon: 'fa-solid fa-video', color: 'text-red-700 dark:text-red-400', border: 'border-red-200 dark:border-red-900', hoverBg: 'hover:bg-red-50 dark:hover:bg-red-900/20' },
        { name: 'PDFs', icon: 'fa-solid fa-file-pdf', color: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-900', hoverBg: 'hover:bg-green-50 dark:hover:bg-green-900/20' },
        { name: 'Apresentação', icon: 'fa-solid fa-person-chalkboard', color: 'text-purple-700 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-900', hoverBg: 'hover:bg-purple-50 dark:hover:bg-purple-900/20' },
        { name: 'ENEM', icon: 'fa-solid fa-graduation-cap', color: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-900', hoverBg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20' },
    ];

    // Configuração de estilos específicos para cada matéria
    const subjectStyles: { [key: string]: { icon: string; activeColor: string; ringColor: string; inactiveColor: string; border: string } } = {
        'GEOGRAFIA': { 
            icon: 'fa-solid fa-earth-americas', 
            activeColor: 'bg-green-600 border-green-600 text-white', 
            ringColor: 'ring-green-600',
            inactiveColor: 'text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30',
            border: 'border-green-200 dark:border-green-800'
        },
        'HISTÓRIA': { 
            icon: 'fa-solid fa-landmark', 
            activeColor: 'bg-amber-600 border-amber-600 text-white', 
            ringColor: 'ring-amber-600',
            inactiveColor: 'text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/30',
            border: 'border-amber-200 dark:border-amber-800'
        },
        'SOCIOLOGIA': { 
            icon: 'fa-solid fa-users', 
            activeColor: 'bg-rose-600 border-rose-600 text-white', 
            ringColor: 'ring-rose-600',
            inactiveColor: 'text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/30',
            border: 'border-rose-200 dark:border-rose-800'
        },
        'FILOSOFIA': { 
            icon: 'fa-solid fa-lightbulb', 
            activeColor: 'bg-purple-600 border-purple-600 text-white', 
            ringColor: 'ring-purple-600',
            inactiveColor: 'text-purple-700 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30',
            border: 'border-purple-200 dark:border-purple-800'
        },
    };

    const handleSaibaMais = (e: React.MouseEvent, subjectName: string) => {
        e.stopPropagation();
        onSubjectSelect(subjectName);
        setTimeout(() => {
            const element = document.getElementById('subject-explainer');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    };

    return (
        <nav className="bg-white/95 dark:bg-gray-900/95 border-b border-gray-200 dark:border-gray-800 sticky top-16 z-30 backdrop-blur-md shadow-sm transition-all duration-300">
            <div className="container mx-auto px-4 lg:px-6">
                <div className="flex flex-col lg:flex-row items-center justify-between py-3 gap-4">
                    
                    {/* Navegação de Matérias */}
                    <div className="w-full lg:w-auto overflow-x-auto no-scrollbar mask-linear-fade">
                        <div className="flex items-center space-x-3 pb-1 lg:pb-0 min-w-max px-1">
                            {subjects.map((subject) => {
                                const style = subjectStyles[subject.name];
                                const isActive = selectedSubject === subject.name;
                                
                                const activeClass = style ? style.activeColor : 'bg-blue-600 border-blue-600 text-white';
                                const ringClass = style && isActive ? `ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-900 ${style.ringColor}` : '';
                                const inactiveClass = style ? `${style.inactiveColor} ${style.border}` : 'text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-800';
                                const iconClass = style ? style.icon : 'fa-solid fa-book-open';

                                return (
                                    <div
                                        key={subject.name}
                                        className={`group relative flex items-center rounded-full border transition-all duration-300 shadow-sm cursor-pointer ${
                                            isActive 
                                            ? `${activeClass} shadow-md ${ringClass}` 
                                            : `bg-white dark:bg-slate-800 ${inactiveClass}`
                                        }`}
                                        onClick={() => onSubjectSelect(subject.name)}
                                    >
                                        <div className="flex items-center px-4 py-2 font-bold text-sm">
                                            <i className={`${iconClass} mr-2.5 ${isActive ? 'text-white' : ''} text-lg`}></i>
                                            {subject.name}
                                        </div>
                                        
                                        <div className={`w-px h-5 mx-0.5 ${isActive ? 'bg-white/40' : 'bg-gray-200 dark:bg-gray-700'}`}></div>

                                        <button
                                            onClick={(e) => handleSaibaMais(e, subject.name)}
                                            className={`px-3 py-2 rounded-r-full transition-colors focus:outline-none ${
                                                isActive 
                                                ? 'hover:bg-black/10 text-white' 
                                                : 'hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400'
                                            }`}
                                            title={`Saiba mais sobre ${subject.name}`}
                                            aria-label={`Saiba mais sobre ${subject.name}`}
                                        >
                                            <i className="fa-solid fa-circle-info text-sm"></i>
                                            <span className="hidden sm:inline ml-1.5 text-xs font-semibold">Info</span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Divisor em mobile */}
                    <div className="w-full h-px bg-gray-100 dark:bg-gray-800 lg:hidden"></div>

                    {/* Links de Recursos */}
                    <div className="w-full lg:w-auto overflow-x-auto no-scrollbar">
                        <div className="flex items-center space-x-2 pb-1 lg:pb-0 min-w-max px-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => onNavLinkClick(link.name)}
                                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-all duration-200 bg-white dark:bg-slate-800/50 ${link.color} ${link.border} ${link.hoverBg} hover:shadow-sm active:scale-95`}
                                >
                                    <i className={`${link.icon} text-sm`}></i>
                                    <span>{link.name}</span>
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
