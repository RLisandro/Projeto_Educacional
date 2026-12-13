
import React, { useEffect, useRef } from 'react';
import { XIcon } from './icons/XIcon';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const AdvertiseModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
        }
        return () => {
           window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                        Anuncie no <span className="text-petroleo-600 dark:text-petroleo-400">Educação</span> <span className="text-gray-500 font-normal">e</span> <span className="text-stone-600 dark:text-stone-300">Mais</span>
                    </h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors" aria-label="Fechar modal">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>
                <div className="p-6 overflow-y-auto text-gray-700 dark:text-gray-300 space-y-4">
                    <p>
                        O <strong>Educação e Mais</strong> atrai milhares de estudantes, educadores e pais engajados em busca de conteúdo educacional de qualidade. Anunciar conosco é uma excelente oportunidade para conectar sua marca a um público focado e em crescimento.
                    </p>
                    <p>
                        Oferecemos diversos formatos de parceria e publicidade. Para saber mais sobre nossas opções e receber nosso media kit, entre em contato pelo e-mail:
                    </p>
                    <p className="text-center font-semibold bg-gray-100 dark:bg-gray-700 p-2 rounded-md transition-colors duration-300">
                        <a href="mailto:parcerias@Educação é o Futuro.com.br" className="text-petroleo-600 dark:text-stone-300 hover:underline">
                            parcerias@Educação é o Futuro.com.br
                        </a>
                    </p>
                </div>
                 <footer className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 text-right rounded-b-lg transition-colors duration-300">
                    <button 
                        onClick={onClose}
                        className="bg-terracota-700 text-white py-2 px-4 rounded-md font-semibold hover:bg-terracota-800 transition-colors"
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

export default AdvertiseModal;
