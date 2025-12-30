
import React, { useState } from 'react';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { MenuIcon } from './icons/MenuIcon';
import { XIcon } from './icons/XIcon';
import { TranslateIcon } from './icons/TranslateIcon';
import { UserIcon } from './icons/UserIcon';
import { LogoutIcon } from './icons/LogoutIcon';
import { SearchIcon } from './icons/SearchIcon';
import { Logo } from './Logo';
import type { ContentCategory } from '../types';

interface HeaderProps {
    theme: string;
    toggleTheme: () => void;
    onNavLinkClick: (category: ContentCategory) => void;
    onTranslateClick: () => void;
    onLoginClick: () => void;
    currentUser?: { name: string; email: string } | null;
    onLogout: () => void;
    searchQuery: string;
    onSearch: (query: string) => void;
}

const navLinks: { name: ContentCategory; href: string; icon: string }[] = [
    { name: 'Exercícios', href: '#', icon: 'fa-solid fa-pencil-alt' },
    { name: 'Vídeo Aulas', href: '#', icon: 'fa-solid fa-video' },
    { name: 'PDFs', href: '#', icon: 'fa-solid fa-file-pdf' },
    { name: 'Apresentação', href: '#', icon: 'fa-solid fa-person-chalkboard' },
    { name: 'ENEM', href: '#', icon: 'fa-solid fa-graduation-cap' },
];


const Header: React.FC<HeaderProps> = ({ 
    theme, 
    toggleTheme, 
    onNavLinkClick, 
    onTranslateClick, 
    onLoginClick, 
    currentUser, 
    onLogout,
    searchQuery,
    onSearch
}) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

    const handleLinkClick = (e: React.MouseEvent, category: ContentCategory) => {
        e.preventDefault();
        onNavLinkClick(category);
    };
    
    const handleMobileLinkClick = (e: React.MouseEvent, category: ContentCategory) => {
        e.preventDefault();
        onNavLinkClick(category);
        setIsMenuOpen(false);
    };

    return (
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md sticky top-0 z-40 h-16 transition-colors duration-300">
            <div className="container mx-auto px-4 h-full flex justify-between items-center gap-4">
                {/* Logo */}
                <div className="flex-shrink-0">
                    <Logo />
                </div>

                {/* Barra de Busca (Desktop) */}
                <div className="hidden lg:flex flex-1 max-w-md relative group">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none transition-colors group-focus-within:text-blue-500">
                        <SearchIcon className="h-4 w-4 text-gray-400" />
                    </span>
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => onSearch(e.target.value)}
                        placeholder="Busque por matérias..."
                        className="w-full py-2 pl-10 pr-4 text-sm bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 focus:border-blue-400 dark:focus:border-orange-400 focus:bg-gradient-to-r focus:from-blue-50/50 focus:to-transparent dark:focus:from-slate-700 dark:focus:to-transparent transition-all duration-300 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                        aria-label="Buscar"
                    />
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-1">
                    {navLinks.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.name)}
                            className="group flex items-center gap-2.5 rounded-lg p-2 font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800/60 transition-colors duration-200"
                        >
                           <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-slate-700 shadow-sm border border-gray-200 dark:border-slate-600 group-hover:bg-blue-500 dark:group-hover:bg-orange-500 transition-all duration-300">
                                <i className={`${link.icon} text-blue-600 dark:text-orange-400 group-hover:text-white dark:group-hover:text-white transition-colors text-sm`}></i>
                           </div>
                           <span className="text-sm group-hover:text-gray-800 dark:group-hover:text-white transition-colors hidden xl:inline">{link.name}</span>
                        </a>
                    ))}
                </nav>

                {/* Right side icons (Desktop) */}
                <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                    <button 
                        onClick={onTranslateClick}
                        className="relative p-2 w-10 h-10 flex justify-center items-center rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-400"
                        aria-label="Abrir tradutor"
                        title="Traduzir texto"
                    >
                        <TranslateIcon className="h-6 w-6" />
                    </button>
                     <button 
                        onClick={toggleTheme}
                        className="relative p-2 w-10 h-10 flex justify-center items-center rounded-full text-gray-600 dark:text-orange-400 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-orange-400"
                        aria-label="Alternar tema"
                    >
                        <MoonIcon className={`h-6 w-6 absolute transition-all duration-300 ease-in-out ${theme === 'light' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`} />
                        <SunIcon className={`h-6 w-6 absolute transition-all duration-300 ease-in-out ${theme === 'dark' ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-0'}`} />
                    </button>
                    
                    {currentUser ? (
                        <div className="relative">
                            <button
                                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                                className="flex items-center gap-2 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-slate-600 pl-3 pr-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-100 dark:hover:bg-slate-700 transition-colors duration-300 shadow-sm"
                            >
                                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                                    {currentUser.name.charAt(0)}
                                </div>
                                <span className="max-w-[100px] truncate hidden sm:inline">{currentUser.name}</span>
                                <i className={`fa-solid fa-chevron-down text-xs transition-transform ${isUserDropdownOpen ? 'rotate-180' : ''}`}></i>
                            </button>
                            {isUserDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 border border-gray-200 dark:border-gray-700 z-50 animate-fade-in">
                                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{currentUser.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{currentUser.email}</p>
                                    </div>
                                    <button
                                        onClick={() => {
                                            onLogout();
                                            setIsUserDropdownOpen(false);
                                        }}
                                        className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                                    >
                                        <LogoutIcon className="h-4 w-4" />
                                        Sair
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <button 
                            onClick={onLoginClick}
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-sm"
                            aria-label="Entrar ou cadastrar"
                        >
                            <UserIcon className="h-5 w-5" />
                            <span className="hidden sm:inline">Entrar</span>
                        </button>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
                        <span className="sr-only">Abrir menu</span>
                        {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
             <div className={`md:hidden absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-lg transition-transform duration-300 ease-in-out ${isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-[150%]'}`}>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="relative group">
                         <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                            <SearchIcon className="h-4 w-4" />
                        </span>
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => onSearch(e.target.value)}
                            placeholder="Busque por matérias..."
                            className="w-full py-2 pl-10 pr-4 text-sm bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/30 focus:border-blue-400 dark:focus:border-orange-400 focus:bg-gradient-to-r focus:from-blue-50/50 focus:to-transparent dark:focus:from-slate-700 dark:focus:to-transparent transition-all duration-300"
                        />
                    </div>
                </div>

                <nav className="flex flex-col px-4 pt-2 pb-4 space-y-1">
                    {navLinks.map((link) => (
                         <a 
                            key={link.name} 
                            href={link.href}
                            onClick={(e) => handleMobileLinkClick(e, link.name)}
                            className="group font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800/50 rounded-lg py-2 px-3 transition-colors flex items-center gap-4"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-700 group-hover:bg-blue-100 dark:group-hover:bg-orange-900/40 transition-colors duration-200">
                                <i className={`${link.icon} w-5 text-center text-blue-600 dark:text-orange-400`}></i>
                            </div>
                            <span className="group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">{link.name}</span>
                        </a>
                    ))}
                    
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-2 space-y-2">
                         {currentUser ? (
                            <>
                                <div className="flex items-center gap-3 px-3 py-2 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                                        {currentUser.name.charAt(0)}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="font-semibold text-gray-800 dark:text-white truncate">{currentUser.name}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{currentUser.email}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => {
                                        onLogout();
                                        setIsMenuOpen(false);
                                    }}
                                    className="group w-full flex items-center gap-4 py-2 px-3 rounded-lg font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                >
                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30 group-hover:bg-red-200 dark:group-hover:bg-red-900/50 transition-colors duration-200">
                                        <LogoutIcon className="w-5 h-5 text-red-600 dark:text-red-400"/>
                                    </div>
                                    <span>Sair da Conta</span>
                                </button>
                            </>
                         ) : (
                            <button 
                                onClick={() => {
                                    onLoginClick();
                                    setIsMenuOpen(false);
                                }}
                                className="group w-full flex items-center gap-4 py-2 px-3 rounded-lg font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800/50 transition-colors"
                                aria-label="Entrar ou cadastrar"
                            >
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-700 group-hover:bg-blue-100 dark:group-hover:bg-orange-900/40 transition-colors duration-200">
                                    <UserIcon className="w-5 h-5 text-blue-600 dark:text-orange-400"/>
                                </div>
                                <span className="group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">Entrar / Cadastrar</span>
                            </button>
                         )}

                        <button 
                            onClick={() => {
                                onTranslateClick();
                                setIsMenuOpen(false);
                            }}
                            className="group w-full flex items-center gap-4 py-2 px-3 rounded-lg font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800/50 transition-colors"
                            aria-label="Abrir tradutor"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-700 group-hover:bg-blue-100 dark:group-hover:bg-orange-900/40 transition-colors duration-200">
                                <TranslateIcon className="w-5 h-5 text-blue-600 dark:text-orange-400"/>
                            </div>
                            <span className="group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">Traduzir Texto</span>
                        </button>

                         <button 
                            onClick={() => {
                                toggleTheme();
                                setIsMenuOpen(false);
                            }}
                            className="group w-full flex items-center gap-4 py-2 px-3 rounded-lg font-semibold text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800/50 transition-colors"
                            aria-label="Alternar tema"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-700 group-hover:bg-blue-100 dark:group-hover:bg-orange-900/40 transition-colors duration-200">
                                {theme === 'light' ? (
                                    <MoonIcon className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                                ) : (
                                    <SunIcon className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                                )}
                            </div>
                            <span className="group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">
                                {theme === 'light' ? 'Modo Escuro' : 'Modo Claro'}
                            </span>
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
