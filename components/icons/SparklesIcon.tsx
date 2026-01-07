
import React from 'react';

export const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <rect x="5" y="3" width="14" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M9 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-40" />
        <path d="M9 12H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-40" />
        <path d="M17 16L18.5 17.5L21 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 6L20 4M21 7L23 6.5M18 9L17 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="5" r="1" fill="currentColor" />
        <path d="M5 18C5 19.6569 6.34315 21 8 21" stroke="currentColor" strokeWidth="2" className="opacity-30" />
    </svg>
);
