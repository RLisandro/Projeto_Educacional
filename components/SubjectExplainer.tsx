
import React, { useState, useRef } from 'react';
import type { Subject } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';

interface SubjectExplainerProps {
    selectedSubject: string;
    subjects: Subject[];
    onSubjectSelect: (subjectName: string) => void;
}

const subjectData = {
    'GEOGRAFIA': {
        title: 'Explorando a Geografia',
        introduction: 'A Geografia é a ciência que estuda o espaço terrestre e as relações entre a sociedade e a natureza. Ela nos ajuda a compreender como os fenômenos físicos e as atividades humanas moldam o mundo em que vivemos.',
        authors: ['Milton Santos', 'Aziz Ab\'Saber', 'Yves Lacoste'],
        importance: 'É fundamental para entender questões globais como mudanças climáticas, urbanização, globalização e a distribuição de recursos, formando cidadãos conscientes do seu papel no espaço.',
        areas: ['Geografia Física (Clima, Relevo)', 'Geografia Humana (População, Urbanização)', 'Geopolítica', 'Cartografia']
    },
    'HISTÓRIA': {
        title: 'Desvendando a História',
        introduction: 'A História é o estudo das ações humanas ao longo do tempo. Ela investiga o passado para compreendermos o presente e refletirmos sobre o futuro, analisando processos, culturas e transformações sociais.',
        authors: ['Eric Hobsbawm', 'Jacques Le Goff', 'Sérgio Buarque de Holanda'],
        importance: 'Conhecer a história é crucial para desenvolver o pensamento crítico, entender a origem dos problemas atuais, valorizar diferentes culturas e evitar a repetição de erros do passado.',
        areas: ['História Antiga', 'História Medieval', 'História Moderna', 'História Contemporânea', 'História do Brasil']
    },
    'SOCIOLOGIA': {
        title: 'Analisando a Sociologia',
        introduction: 'A Sociologia é a ciência que estuda a sociedade, as relações sociais, as instituições e os fenômeros culturais. Ela busca entender como as estruturas sociais influenciam o comportamento individual e coletivo.',
        authors: ['Émile Durkheim', 'Karl Marx', 'Max Weber'],
        importance: 'Ajuda a desnaturalizar fenômenos sociais, como a desigualdade e o preconceito, desenvolvendo um olhar crítico sobre a realidade e a capacidade de analisar as estruturas de poder na sociedade.',
        areas: ['Teorias Sociológicas Clássicas', 'Movimentos Sociais', 'Estratificação Social', 'Indústria Cultural', 'Sociologia da Educação']
    },
    'FILOSOFIA': {
        title: 'Questionando com a Filosofia',
        introduction: 'A Filosofia é a busca pelo conhecimento através da razão e da reflexão crítica. Ela se debruça sobre questões fundamentais da existência humana, como a verdade, a moral, o conhecimento e o sentido da vida.',
        authors: ['Platão', 'Aristóteles', 'René Descartes', 'Immanuel Kant'],
        importance: 'Desenvolve a capacidade de argumentação, o pensamento lógico e a autonomia intelectual. A filosofia nos ensina a questionar o senso comum e a fundamentar nossas próprias convicções.',
        areas: ['Ética e Moral', 'Teoria do Conhecimento', 'Filosofia Política', 'Metafísica', 'Lógica']
    },
    'ENSINO RELIGIOSO': {
        title: 'Ensino Religioso e Diversidade',
        introduction: 'O Ensino Religioso é uma disciplina que estuda o fenômeno religioso a partir de diversas perspectivas: histórica, sociológica, antropológica e ética. Busca promover o conhecimento das tradições religiosas sem proselitismo.',
        authors: ['Mircea Eliade', 'Rudolf Otto', 'Leonardo Boff'],
        importance: 'É essencial para promover a cultura de paz, a tolerância e o respeito às diferenças. Ajuda o estudante a compreender os valores que fundamentam diversas culturas e a combater o preconceito religioso.',
        areas: ['História das Religiões', 'Mitos e Símbolos', 'Ética e Cidadania', 'Diversidade Religiosa no Brasil', 'Manifestações do Sagrado']
    }
};


const SubjectExplainer: React.FC<SubjectExplainerProps> = ({ selectedSubject, subjects, onSubjectSelect }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const data = subjectData[selectedSubject as keyof typeof subjectData];

    if (!data) return null;

    const handleToggle = () => {
        const nextState = !isExpanded;
        setIsExpanded(nextState);

        // Timeout to allow the expansion animation to start/finish and DOM to update
        setTimeout(() => {
            if (sectionRef.current) {
                // Calculate position: Element Top + Current Scroll - Sticky Headers Offset
                const headerOffset = 150; 
                const elementPosition = sectionRef.current.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }, 100);
    };

    return (
        <section id="subject-explainer" ref={sectionRef} className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm transition-all duration-500 scroll-mt-36">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <BookOpenIcon className="h-8 w-8 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    <div>
                        <h2 className="font-bold text-xl text-blue-900 dark:text-blue-200">{data.title}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Um panorama sobre a disciplina de {selectedSubject.toLowerCase()}</p>
                    </div>
                </div>
                <button 
                    onClick={handleToggle}
                    className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center"
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? 'Leia menos' : 'Leia mais'}
                    <i className={`fa-solid fa-chevron-down ml-2 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}></i>
                </button>
            </div>
            
            <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 pt-6' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="flex flex-wrap gap-2 mb-4 border-b border-gray-200 dark:border-slate-700 pb-4">
                        {subjects.map(subject => (
                            <button
                                key={subject.name}
                                onClick={() => onSubjectSelect(subject.name)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                                    selectedSubject === subject.name
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                        : 'bg-transparent text-gray-700 dark:text-gray-300 border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700'
                                }`}
                            >
                                {subject.name}
                            </button>
                        ))}
                    </div>
                    
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                        <p className="italic">"{data.introduction}"</p>
                        
                        <div>
                            <h4 className="font-semibold text-blue-800 dark:text-blue-300">Principais Autores/Pesquisadores:</h4>
                            <p>{data.authors.join(', ')}.</p>
                        </div>
                        
                        <div>
                            <h4 className="font-semibold text-blue-800 dark:text-blue-300">Por que é importante?</h4>
                            <p>{data.importance}</p>
                        </div>

                        <div>
                            <h4 className="font-semibold text-blue-800 dark:text-blue-300">Principais áreas de estudo:</h4>
                            <ul className="list-disc list-inside space-y-1 mt-1">
                                {data.areas.map(area => <li key={area}>{area}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SubjectExplainer;
