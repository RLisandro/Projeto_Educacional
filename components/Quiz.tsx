
import React, { useState, useEffect, useRef } from 'react';
import type { QuizQuestion, QuizCollection, Subject } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';

interface QuizProps {
    quizzes: Record<string, QuizCollection>;
    selectedSubject: string;
    subjects: Subject[];
    onSubjectSelect: (subjectName: string) => void;
}

const Quiz: React.FC<QuizProps> = ({ quizzes, selectedSubject, subjects, onSubjectSelect }) => {
    // Local state to allow filtering quizzes independently of the global subject
    const [quizSubject, setQuizSubject] = useState(selectedSubject);
    const [activeQuizTitle, setActiveQuizTitle] = useState<string | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
    const [showResult, setShowResult] = useState(false);

    // Sync local subject when global subject changes
    useEffect(() => {
        setQuizSubject(selectedSubject);
    }, [selectedSubject]);

    // Reset component state when quiz subject changes
    useEffect(() => {
        setActiveQuizTitle(null);
        handleRestart();
    }, [quizSubject]);

    const subjectQuizzes = quizzes[quizSubject] || {};
    const quizTitles = Object.keys(subjectQuizzes);
    const currentQuizQuestions = activeQuizTitle ? subjectQuizzes[activeQuizTitle] : [];

    const score = currentQuizQuestions.reduce((acc, question, index) => {
        return selectedAnswers[index] === question.correctAnswer ? acc + 1 : acc;
    }, 0);

    const handleAnswerSelect = (answer: string) => {
        setSelectedAnswers(prev => ({ ...prev, [currentQuestionIndex]: answer }));
    };

    const handleNext = () => {
        if (currentQuestionIndex < currentQuizQuestions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setShowResult(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswers({});
        setShowResult(false);
    };

    const handleSelectQuiz = (title: string) => {
        setActiveQuizTitle(title);
        handleRestart();
    };

    const handleBackToList = () => {
        setActiveQuizTitle(null);
    };

    const renderQuizSelection = () => (
        <div>
            <div className="border-b-2 border-blue-200 dark:border-blue-800 pb-2 mb-4">
                <h3 className="font-bold text-2xl text-blue-900 dark:text-blue-200">Quiz Interativo</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">Selecione uma matéria e um tópico para começar:</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 my-4 pb-4 border-b border-gray-200 dark:border-slate-700">
                 <span className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Filtrar Matéria:</span>
                 <div className="flex flex-wrap gap-2">
                    {subjects.map(subject => (
                        <button
                            key={subject.name}
                            onClick={() => setQuizSubject(subject.name)}
                            className={`px-3 py-1.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${
                                quizSubject === subject.name
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                    : 'bg-transparent text-gray-700 dark:text-gray-300 border-gray-300 dark:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700 hover:border-gray-400 dark:hover:border-slate-500'
                            }`}
                        >
                            {subject.name}
                        </button>
                    ))}
                </div>
            </div>

            {quizTitles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                    {quizTitles.map(title => (
                        <button
                            key={title}
                            onClick={() => handleSelectQuiz(title)}
                            className="p-4 bg-white dark:bg-slate-700/50 rounded-lg border-2 border-gray-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 text-left shadow-sm hover:shadow-md"
                        >
                            <h4 className="font-bold text-lg text-blue-800 dark:text-blue-300">{title}</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{subjectQuizzes[title].length} perguntas</p>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 bg-gray-50 dark:bg-slate-700/30 rounded-lg border border-dashed border-gray-300 dark:border-gray-600">
                     <p className="text-gray-600 dark:text-gray-400">Nenhum quiz disponível para <span className="font-semibold text-blue-600 dark:text-blue-400">{quizSubject}</span> no momento.</p>
                </div>
            )}
        </div>
    );

    const renderActiveQuiz = () => {
        if (showResult) {
            return renderResults();
        }

        const question = currentQuizQuestions[currentQuestionIndex];
        return (
            <div>
                <div className="mb-4">
                     <button onClick={handleBackToList} className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-3 flex items-center gap-1">
                        <i className="fa-solid fa-arrow-left"></i> Voltar para a lista de quizzes
                     </button>
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded">{quizSubject}</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Pergunta {currentQuestionIndex + 1} de {currentQuizQuestions.length}</span>
                     </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                        <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${((currentQuestionIndex + 1) / currentQuizQuestions.length) * 100}%` }}
                        ></div>
                    </div>

                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-1 leading-snug">{question.question}</h4>
                </div>
                <div className="space-y-3">
                    {question.options.map(option => (
                        <button
                            key={option}
                            onClick={() => handleAnswerSelect(option)}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 relative ${
                                selectedAnswers[currentQuestionIndex] === option
                                    ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-500 shadow-sm'
                                    : 'bg-white dark:bg-slate-700/50 border-gray-200 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-700 hover:border-blue-300 dark:hover:border-blue-400'
                            }`}
                        >
                            <span className="text-gray-800 dark:text-gray-200 font-medium">{option}</span>
                            {selectedAnswers[currentQuestionIndex] === option && (
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full"></span>
                            )}
                        </button>
                    ))}
                </div>
                <button
                    onClick={handleNext}
                    disabled={!selectedAnswers[currentQuestionIndex]}
                    className="w-full mt-8 bg-blue-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-gray-700 disabled:text-gray-500 dark:disabled:text-gray-500 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform active:scale-[0.99] transition-all"
                >
                    {currentQuestionIndex < currentQuizQuestions.length - 1 ? 'Próxima Pergunta' : 'Ver Resultado'}
                </button>
            </div>
        );
    };

    const renderResults = () => (
        <div className="text-center animate-fade-in">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                 <CheckCircleIcon className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Quiz Finalizado!</h4>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-6">{activeQuizTitle}</p>
            
            <div className="bg-gray-50 dark:bg-slate-700/30 p-6 rounded-xl border border-gray-200 dark:border-slate-600 mb-8 inline-block min-w-[280px]">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Sua Pontuação</p>
                <div className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">
                    {score} <span className="text-xl text-gray-400 dark:text-gray-500">/ {currentQuizQuestions.length}</span>
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                     {score > (currentQuizQuestions.length * 0.7) ? 'Excelente! Você domina o assunto!' : score > (currentQuizQuestions.length * 0.4) ? 'Bom trabalho! Continue praticando.' : 'Continue estudando! Você vai melhorar.'}
                </p>
            </div>

            <div className="text-left max-h-80 overflow-y-auto pr-2 mb-8 space-y-4">
                <h5 className="font-bold text-gray-700 dark:text-gray-300 sticky top-0 bg-white dark:bg-slate-800 py-2">Gabarito:</h5>
                {currentQuizQuestions.map((q, index) => (
                    <div key={index} className={`p-4 rounded-lg border ${selectedAnswers[index] === q.correctAnswer ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-900/30' : 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-900/30'}`}>
                        <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm mb-2">{index + 1}. {q.question}</p>
                        <div className="flex flex-col gap-1 text-sm">
                             <div className="flex items-center gap-2">
                                {selectedAnswers[index] === q.correctAnswer 
                                    ? <CheckCircleIcon className="w-4 h-4 text-green-600" /> 
                                    : <XCircleIcon className="w-4 h-4 text-red-600" />
                                }
                                <span className={selectedAnswers[index] === q.correctAnswer ? 'text-green-700 dark:text-green-400 font-medium' : 'text-red-700 dark:text-red-400 line-through'}>
                                    Sua resposta: {selectedAnswers[index] || "Não respondida"}
                                </span>
                            </div>
                            {selectedAnswers[index] !== q.correctAnswer && (
                                <div className="flex items-center gap-2 ml-6">
                                    <span className="text-gray-500 dark:text-gray-400">Correta:</span>
                                    <span className="text-green-700 dark:text-green-400 font-medium">{q.correctAnswer}</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleRestart} className="bg-blue-600 text-white py-2.5 px-6 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-sm">
                    Tentar Novamente
                </button>
                <button onClick={handleBackToList} className="bg-white dark:bg-slate-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-slate-600 py-2.5 px-6 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-slate-600 transition-colors shadow-sm">
                    Escolher outro Quiz
                </button>
            </div>
        </div>
    );

    return (
        <section className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm transition-colors duration-300 scroll-mt-24" id="quiz-section">
            {activeQuizTitle ? renderActiveQuiz() : renderQuizSelection()}
        </section>
    );
};

export default Quiz;
