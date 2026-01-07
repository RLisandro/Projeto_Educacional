
import React from 'react';

export const TranslateIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="M5 8H13M9 4V8M11 15C11 15 10 18 6 18M4 11C4 13.5 6 16 9 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 20L17 12L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 17H18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-20" />
        <path d="M2 12C2 12 5 9 12 9C19 9 22 12 22 12" stroke="currentColor" strokeWidth="1" className="opacity-10" />
    </svg>
);
