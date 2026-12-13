
import React, { useEffect, useRef } from 'react';
import { XIcon } from './icons/XIcon';
import type { ContentItem, ContentItemType, ContentCategory } from '../types';

interface ContentModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: ContentCategory | null;
    items: ContentItem[];
}

const categoryIcons: Record<ContentCategory, string> = {
    'Exercícios': 'fa-solid fa-pencil-alt',
    'Vídeo Aulas': 'fa-solid fa-video',
    'PDFs': 'fa-solid fa-file-pdf',
    'Apresentação': 'fa-solid fa-person-chalkboard',
    'ENEM': 'fa-solid fa-graduation-cap',
};

const itemIcons: Record<ContentItemType, string> = {
    'PDF': 'fa-solid fa-file-pdf text-red-500',
    'Vídeo': 'fa-solid fa-play-circle text-purple-500',
    'Apresentação': 'fa-solid fa-file-powerpoint text-stone-600',
    'Exercício': 'fa-solid fa-clipboard-list text-petroleo-500',
    'Link': 'fa-solid fa-external-link-alt text-green-500',
};


const ContentModal: React.FC<ContentModalProps> = ({ isOpen, onClose, category, items }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') onClose();
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
        }
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    if (!isOpen || !category) return null;

    const shouldDownload = (type: ContentItemType) => ['PDF', 'Apresentação'].includes(type);

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
                style={{ animation: 'fade-in-scale 0.3s forwards' }}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-t-lg transition-colors duration-300">
                    <div className="flex items-center gap-3">
                        <i className={`${categoryIcons[category]} h-7 w-7 text-petroleo-700 dark:text-petroleo-400`}></i>
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{category}</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>
                
                <div className="p-6 overflow-y-auto flex-grow bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
                    <div key={category} className="animate-fade-in">
                        {items.length > 0 ? (
                            <ul className="space-y-4">
                                {items.map(item => (
                                    <li key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-petroleo-200 dark:hover:border-petroleo-900 transition-all duration-200 shadow-sm">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <i className={`${itemIcons[item.type]} text-2xl`}></i>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-800 dark:text-gray-100 leading-tight">{item.title}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">{item.description}</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                                            <a 
                                                href={item.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="w-full sm:w-auto flex-shrink-0 bg-terracota-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-terracota-700 transition-colors text-sm text-center flex items-center justify-center gap-2"
                                            >
                                                {item.type === 'Vídeo' ? <i className="fa-solid fa-play"></i> : null}
                                                Acessar
                                            </a>
                                            {shouldDownload(item.type) && (
                                                <a 
                                                    href={item.url}
                                                    download
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full sm:w-auto flex-shrink-0 bg-emerald-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-emerald-700 transition-colors text-sm text-center flex items-center justify-center gap-2"
                                                >
                                                    <i className="fa-solid fa-download"></i>
                                                    Baixar
                                                </a>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-center py-10">
                                <div className="text-gray-300 dark:text-gray-700 text-6xl mb-4">
                                    <i className="fa-solid fa-folder-open"></i>
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 font-medium">Nenhum material disponível nesta seção no momento.</p>
                            </div>
                        )}
                    </div>
                </div>

                <footer className="p-4 bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 text-right rounded-b-lg transition-colors duration-300">
                    <button 
                        onClick={onClose}
                        className="bg-neutral-600 text-white py-2 px-6 rounded-md font-bold hover:bg-neutral-700 transition-colors text-sm"
                    >
                        Fechar
                    </button>
                </footer>
            </div>
             <style>{`
                @keyframes fade-in-scale {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </div>
    );
};

export default ContentModal;
