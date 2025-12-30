
import React from 'react';
import { TranslateIcon } from './icons/TranslateIcon';

interface FloatingTranslateButtonProps {
    onClick: () => void;
}

const FloatingTranslateButton: React.FC<FloatingTranslateButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 w-12 h-12 flex items-center justify-center"
            aria-label="Abrir ferramenta de tradução com IA"
            title="Tradutor Inteligente"
        >
            <TranslateIcon className="h-6 w-6" />
        </button>
    );
};

export default FloatingTranslateButton;
