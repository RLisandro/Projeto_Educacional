
import React from 'react';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface FloatingChatButtonProps {
    onClick: () => void;
}

const FloatingChatButton: React.FC<FloatingChatButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="bg-terracota-600 text-white p-3 rounded-full shadow-lg hover:bg-terracota-700 transition transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-terracota-500 w-12 h-12 flex items-center justify-center"
            aria-label="Abrir Chatbot IA"
            title="Tire suas dúvidas com a IA"
        >
            <BrainCircuitIcon className="h-6 w-6" />
        </button>
    );
};

export default FloatingChatButton;
