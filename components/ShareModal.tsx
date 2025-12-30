
import React, { useState, useEffect, useRef } from 'react';
import { XIcon } from './icons/XIcon';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    url: string;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, title, url }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const [copyText, setCopyText] = useState('Copiar');

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
            // Reset copy button text when modal opens
            setCopyText('Copiar');
        }
        return () => {
           window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    const handleCopy = () => {
        navigator.clipboard.writeText(url).then(() => {
            setCopyText('Copiado!');
            setTimeout(() => setCopyText('Copiar'), 2000);
        }).catch(err => {
            console.error('Falha ao copiar o texto: ', err);
            setCopyText('Erro!');
        });
    };

    if (!isOpen) return null;

    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(`Confira este artigo do EducaMais: ${title}`);

    const socialLinks = {
        whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
        twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Compartilhar Artigo</h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors" aria-label="Fechar modal">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>
                <div className="p-6 overflow-y-auto text-gray-700 dark:text-gray-300 space-y-4">
                    <p className="font-semibold text-center text-gray-800 dark:text-gray-200">{title}</p>
                    <div className="flex justify-center space-x-4 text-3xl">
                        <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-600 transition-colors" title="Compartilhar no WhatsApp"><i className="fab fa-whatsapp"></i></a>
                        <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition-colors" title="Compartilhar no Facebook"><i className="fab fa-facebook"></i></a>
                        <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-500 transition-colors" title="Compartilhar no Twitter"><i className="fab fa-twitter"></i></a>
                    </div>
                    <div className="flex items-center space-x-2 pt-4">
                        <input
                            type="text"
                            value={url}
                            readOnly
                            className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-md text-sm"
                        />
                        <button
                            onClick={handleCopy}
                            className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors whitespace-nowrap"
                        >
                            {copyText}
                        </button>
                    </div>
                </div>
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

export default ShareModal;
