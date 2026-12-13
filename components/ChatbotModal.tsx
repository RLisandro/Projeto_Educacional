
import React, { useState, useEffect, useRef } from 'react';
import { askAI } from '../services/aiService';
import type { Subject } from '../types';
import { XIcon } from './icons/XIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';

interface ChatbotModalProps {
    isOpen: boolean;
    onClose: () => void;
    subjects: Subject[];
}

const skillsBySubject: Record<string, string[]> = {
    'GEOGRAFIA': ['Explicar Conceitos Climáticos', 'Analisar Relevo e Hidrografia', 'Descrever Biomas', 'Geopolítica e Blocos Econômicos'],
    'HISTÓRIA': ['Resumir Períodos Históricos', 'Explicar Revoluções e Guerras', 'Analisar Fontes Históricas', 'Biografias de Personagens'],
    'SOCIOLOGIA': ['Definir Teorias Sociológicas', 'Analisar Movimentos Sociais', 'Explicar Desigualdade Social', 'Cultura e Indústria Cultural'],
    'FILOSOFIA': ['Comparar Filósofos', 'Explicar Correntes Filosóficas', 'Analisar Dilemas Éticos', 'Interpretar Alegorias e Mitos'],
    'ENSINO RELIGIOSO': ['Explicar Tradições Religiosas', 'Analisar Mitos e Símbolos', 'Discutir Diversidade e Tolerância', 'História das Grandes Religiões'],
};

const ChatbotModal: React.FC<ChatbotModalProps> = ({ isOpen, onClose, subjects }) => {
    const [selectedSubject, setSelectedSubject] = useState<string>(subjects[0]?.name || '');
    const [availableSkills, setAvailableSkills] = useState<string[]>(skillsBySubject[selectedSubject] || []);
    const [selectedSkill, setSelectedSkill] = useState<string>('');
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const modalRef = useRef<HTMLDivElement>(null);

    // Update skills and reset selection when subject changes
    useEffect(() => {
        const newSkills = skillsBySubject[selectedSubject] || [];
        setAvailableSkills(newSkills);
        setSelectedSkill(newSkills[0] || ''); // Auto-select the first skill
    }, [selectedSubject]);
    
    // Reset state when modal is closed
    useEffect(() => {
        if (!isOpen) {
            setQuestion('');
            setAnswer('');
            setError('');
            setIsLoading(false);
            if (subjects.length > 0) {
                setSelectedSubject(subjects[0].name);
            }
        }
    }, [isOpen, subjects]);
    
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
           window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!question.trim() || !selectedSubject || !selectedSkill) {
            setError('Por favor, selecione uma matéria, uma habilidade e faça uma pergunta.');
            return;
        }
        setIsLoading(true);
        setError('');
        setAnswer('');
        try {
            const response = await askAI(selectedSubject, selectedSkill, question);
            setAnswer(response);
        } catch (err) {
            setError('Ocorreu um erro ao buscar a resposta. Tente novamente.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
                style={{ animation: 'fade-in-scale 0.3s forwards' }}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-t-lg transition-colors duration-300">
                    <div className="flex items-center gap-3">
                        <BrainCircuitIcon className="h-8 w-8 text-petroleo-700 dark:text-petroleo-400" />
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Tire suas Dúvidas com a IA</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="p-6 flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Matéria</label>
                            <select
                                id="subject"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                                className="w-full p-2 border border-gray-200 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-700/50 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-petroleo-500 focus:outline-none transition-colors duration-200"
                            >
                                {subjects.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                            </select>
                        </div>
                         <div>
                            <label htmlFor="skill" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Habilidade da IA</label>
                            <select
                                id="skill"
                                value={selectedSkill}
                                onChange={(e) => setSelectedSkill(e.target.value)}
                                className="w-full p-2 border border-gray-300 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-700/50 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-petroleo-500 focus:outline-none transition-colors duration-200"
                                disabled={availableSkills.length === 0}
                            >
                                {availableSkills.map(skill => <option key={skill} value={skill}>{skill}</option>)}
                            </select>
                        </div>
                        <div className="md:col-span-2">
                             <label htmlFor="question" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sua Pergunta</label>
                            <textarea
                                id="question"
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="Ex: O que é sincretismo religioso?"
                                className="w-full p-2 border border-gray-200 dark:border-neutral-600 bg-gray-50 dark:bg-neutral-700/50 text-gray-800 dark:text-gray-200 rounded-md h-24 resize-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-800 focus:ring-petroleo-500 focus:outline-none transition-colors duration-200"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full mt-4 bg-terracota-700 text-white py-2 px-4 rounded-md font-semibold hover:bg-terracota-800 transition-colors disabled:bg-terracota-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? <><LoaderIcon /> Gerando Resposta...</> : 'Perguntar'}
                    </button>
                </form>
                
                <div className="p-6 overflow-y-auto flex-grow bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
                    <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-2">Resposta:</h3>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-md border dark:border-gray-700 min-h-[100px] prose prose-sm dark:prose-invert max-w-none transition-colors duration-300">
                        {isLoading && (
                            <div className="space-y-3 animate-pulse">
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                            </div>
                        )}
                        {error && <p className="text-red-500">{error}</p>}
                        {answer && <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{answer}</p>}
                        {!isLoading && !answer && !error && <p className="text-gray-400">A resposta da IA aparecerá aqui.</p>}
                    </div>
                </div>
            </div>
             <style>{`
                @keyframes fade-in-scale {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </div>
    );
};

export default ChatbotModal;
