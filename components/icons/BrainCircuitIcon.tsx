
import React from 'react';

export const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 5a3 3 0 1 0-5.993.13a3 3 0 0 0 5.993-.13m5.993.13A3 3 0 1 0 12 5a3 3 0 0 0 5.993.13" />
        <path d="M12 12a3 3 0 1 0-5.993.13a3 3 0 0 0 5.993-.13m5.993.13A3 3 0 1 0 12 12a3 3 0 0 0 5.993.13" />
        <path d="M12 19a3 3 0 1 0-5.993.13a3 3 0 0 0 5.993-.13m5.993.13A3 3 0 1 0 12 19a3 3 0 0 0 5.993.13" />
        <path d="M21 12h-3m-6 0H3m6 7V12m0-7V3" />
        <path d="m14.5 6.5-5 5m0-5 5 5m-5 2 5 5m0-5-5 5" />
    </svg>
);
