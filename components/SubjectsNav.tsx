
import React from 'react';
import type { Subject } from '../types';

interface SubjectsNavProps {
    subjects: Subject[];
    selectedSubject: string;
    onSubjectSelect: (subjectName: string) => void;
}

const SubjectsNav: React.FC<SubjectsNavProps> = ({ subjects, selectedSubject, onSubjectSelect }) => {
    // Defines a set of "special" subjects that will get a distinct style
    const specialSubjects: { [key: string]: { icon: string; activeColor: string; inactiveColor: string; border: string } } = {
        'GEOGRAFIA': { 
            icon: 'fa-solid fa-earth-americas', 
            activeColor: 'bg-green-600 border-green-600', 
            inactiveColor: 'text-green-700 dark:text-green-400',
            border: 'border-green-200 dark:border-green-800'
        },
        'HISTÓRIA': { 
            icon: 'fa-solid fa-landmark', 
            activeColor: 'bg-amber-600 border-amber-600', 
            inactiveColor: 'text-amber-700 dark:text-amber-400',
            border: 'border-amber-200 dark:border-amber-800'
        },
        'SOCIOLOGIA': { 
            icon: 'fa-solid fa-users', 
            activeColor: 'bg-rose-600 border-rose-600', 
            inactiveColor: 'text-rose-700 dark:text-rose-400',
            border: 'border-rose-200 dark:border-rose-800'
        },
        'FILOSOFIA': { 
            icon: 'fa-solid fa-lightbulb', 
            activeColor: 'bg-purple-600 border-purple-600', 
            inactiveColor: 'text-purple-700 dark:text-purple-400',
            border: 'border-purple-200 dark:border-purple-800'
        },
        'ENSINO RELIGIOSO': { 
            icon: 'fa-solid fa-hands-praying', 
            activeColor: 'bg-teal-600 border-teal-600', 
            inactiveColor: 'text-teal-700 dark:text-teal-400',
            border: 'border-teal-200 dark:border-teal-800'
        },
    };

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, subjectName: string) => {
        e.preventDefault();
        onSubjectSelect(subjectName);
    };

    // sticky top-16 (64px) to position below the Header
    return (
        <nav className="bg-white/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700 sticky top-16 z-30 backdrop-blur-sm transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="flex items-center space-x-2 md:space-x-4 text-sm font-semibold text-gray-600 dark:text-gray-300 overflow-x-auto py-3 no-scrollbar">
                    {subjects.map((subject, index) => {
                        const style = specialSubjects[subject.name];
                        const isActive = selectedSubject === subject.name;

                         // Fallback styles if subject doesn't have specific config
                         const activeClass = style ? style.activeColor : 'bg-blue-600 border-blue-600';
                         const inactiveClass = style ? `${style.inactiveColor} ${style.border}` : 'text-blue-800 dark:text-blue-200 border-gray-200 dark:border-gray-600';
                         const iconClass = style ? style.icon : 'fa-solid fa-book';

                        if (style) {
                            // Render special subjects with a distinct "pill" style
                            return (
                                <a
                                    key={index}
                                    href={`/?materia=${subject.name.toLowerCase()}`}
                                    onClick={(e) => handleLinkClick(e, subject.name)}
                                    className={`flex items-center px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap shadow-sm border ${
                                        isActive 
                                        ? `${activeClass} text-white` 
                                        : `bg-white dark:bg-gray-700 ${inactiveClass} hover:bg-gray-50 dark:hover:bg-gray-600`
                                    }`}
                                >
                                    <i className={`${iconClass} mr-2 w-4 text-center ${isActive ? 'text-white' : ''}`}></i>
                                    <span>{subject.name}</span>
                                </a>
                            );
                        }

                        // Render other subjects as simpler links
                        return (
                             <a 
                                key={index} 
                                href={`/?materia=${subject.name.toLowerCase()}`}
                                onClick={(e) => handleLinkClick(e, subject.name)}
                                className={`py-2 px-3 rounded-full transition-colors duration-300 whitespace-nowrap ${
                                    isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 hover:text-blue-800 dark:hover:text-blue-300'
                                }`}
                            >
                                {subject.name}
                            </a>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
};

export default SubjectsNav;
