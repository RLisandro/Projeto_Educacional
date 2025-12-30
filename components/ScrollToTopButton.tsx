
import React, { useState, useEffect } from 'react';
import { ArrowUpIcon } from './icons/ArrowUpIcon';

const ScrollToTopButton: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    // If not visible, don't render anything to avoid taking up space in the flex stack
    if (!isVisible) return null;

    return (
        <button
            type="button"
            onClick={scrollToTop}
            className="p-3 rounded-full bg-gray-600/80 hover:bg-gray-700 text-white shadow-lg transition-all duration-300 transform hover:scale-110 z-40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 w-12 h-12 flex items-center justify-center animate-fade-in"
            aria-label="Voltar ao topo"
            title="Voltar ao topo"
        >
            <ArrowUpIcon className="h-6 w-6" />
        </button>
    );
};

export default ScrollToTopButton;
