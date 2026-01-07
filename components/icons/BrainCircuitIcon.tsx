
import React from 'react';

export const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" className="opacity-20" />
        <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" stroke="currentColor" strokeWidth="1.5" className="opacity-10" />
        <path d="M9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12Z" fill="currentColor" fillOpacity="0.2" />
        <path d="M12 7V5M12 19V17M17 12H19M5 12H7M15.5 8.5L17 7M7 17L8.5 15.5M15.5 15.5L17 17M7 7L8.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
        <path d="M12 9C10.3431 9 9 10.3431 9 12" stroke="white" strokeWidth="0.5" strokeLinecap="round" className="opacity-50" />
    </svg>
);
