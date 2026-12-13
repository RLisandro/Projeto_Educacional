
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface FloatingSummaryButtonProps {
    onClick: () => void;
}

const FloatingSummaryButton: React.FC<FloatingSummaryButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="fixed bottom-48 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 transition transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 z-50"
            aria-label="Abrir ferramenta de resumo com IA"
        >
            <SparklesIcon className="h-8 w-8" />
        </button>
    );
};

export default FloatingSummaryButton;
