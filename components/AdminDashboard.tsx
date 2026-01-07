
import React, { useState, useRef } from 'react';
import type { QuizQuestion, QuizCollection, ContentCollection, ContentCategory, ContentItem, ContentItemType, Article } from '../types';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';
import { PlusCircleIcon } from './icons/PlusCircleIcon';
import { LogoutIcon } from './icons/LogoutIcon';
import { EyeIcon } from './icons/EyeIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { DocumentTextIcon } from './icons/DocumentTextIcon';
import { QuestionMarkCircleIcon } from './icons/QuestionMarkCircleIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { WrenchScrewdriverIcon } from './icons/WrenchScrewdriverIcon';
import { CloudUploadIcon } from './icons/CloudUploadIcon';

interface AdminDashboardProps {
    isAdmin: boolean;
    isMaintenanceMode: boolean;
    setMaintenanceMode: (enabled: boolean) => void;
    quizzes: Record<string, QuizCollection>;
    setQuizzes: React.Dispatch<React.SetStateAction<Record<string, QuizCollection>>>;
    content: ContentCollection;
    setContent: React.Dispatch<React.SetStateAction<ContentCollection>>;
    articles: Article[];
    setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
    onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ isAdmin, isMaintenanceMode, setMaintenanceMode, quizzes, setQuizzes, content, setContent, articles, setArticles, onLogout }) => {
    if (!isAdmin) {
        if (typeof window !== 'undefined') {
            window.location.href = '/';
        }
        return null;
    }

    const [managementView, setManagementView] = useState<'dashboard' | 'quizzes' | 'content' | 'articles'>('dashboard');
    
    // Quiz state
    const quizSubjects = Object.keys(quizzes);
    const [selectedQuizSubject, setSelectedQuizSubject] = useState<string>(quizSubjects[0]);
    const [selectedQuizTitle, setSelectedQuizTitle] = useState<string | null>(null);
    const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);
    const [editingQuestionIndex, setEditingQuestionIndex] = useState<number | null>(null);
    const [isAddingQuestion, setIsAddingQuestion] = useState(false);

    // Content state
    const contentCategories = Object.keys(content) as ContentCategory[];
    const [selectedContentCategory, setSelectedContentCategory] = useState<ContentCategory>(contentCategories[0]);
    const [editingContent, setEditingContent] = useState<ContentItem | null>(null);
    const [isAddingContent, setIsAddingContent] = useState(false);

    // Article state
    const [editingArticle, setEditingArticle] = useState<Article | null>(null);
    const [editingArticleIndex, setEditingArticleIndex] = useState<number | null>(null);
    const [isAddingArticle, setIsAddingArticle] = useState(false);

    // Handlers
    const handleSaveQuestion = (updatedQuestion: QuizQuestion) => {
        if (!selectedQuizTitle) return;
        setQuizzes(prev => {
            const subjectQuizzes = { ...prev[selectedQuizSubject] };
            const newQuestions = [...subjectQuizzes[selectedQuizTitle]];
            if (editingQuestionIndex !== null) {
                newQuestions[editingQuestionIndex] = updatedQuestion;
            } else {
                newQuestions.push(updatedQuestion);
            }
            subjectQuizzes[selectedQuizTitle] = newQuestions;
            return { ...prev, [selectedQuizSubject]: subjectQuizzes };
        });
        setEditingQuestion(null);
        setEditingQuestionIndex(null);
        setIsAddingQuestion(false);
    };

    const handleDeleteQuestion = (index: number) => {
        if (!selectedQuizTitle || !window.confirm("Confirmar exclusão desta questão?")) return;
        setQuizzes(prev => {
            const subjectQuizzes = { ...prev[selectedQuizSubject] };
            subjectQuizzes[selectedQuizTitle] = subjectQuizzes[selectedQuizTitle].filter((_, i) => i !== index);
            return { ...prev, [selectedQuizSubject]: subjectQuizzes };
        });
    };

    const handleSaveContent = (item: ContentItem) => {
        setContent(prev => {
            const categoryItems = [...prev[selectedContentCategory]];
            const existingIndex = categoryItems.findIndex(i => i.id === item.id);
            if (existingIndex > -1) categoryItems[existingIndex] = item;
            else categoryItems.push(item);
            return { ...prev, [selectedContentCategory]: categoryItems };
        });
        setEditingContent(null);
        setIsAddingContent(false);
    };

    const handleSaveArticle = (article: Article) => {
        setArticles(prev => {
            const newArticles = [...prev];
            if (editingArticleIndex !== null) newArticles[editingArticleIndex] = article;
            else newArticles.push(article);
            return newArticles;
        });
        setEditingArticle(null);
        setEditingArticleIndex(null);
        setIsAddingArticle(false);
    };

    const handleResetData = () => {
        if (window.confirm("Restaurar o site ao estado original de fábrica? Todas as alterações serão perdidas.")) {
            localStorage.clear();
            window.location.reload();
        }
    };

    // Render Components
    const renderMetricCard = (title: string, value: number, icon: React.ReactNode, colorClass: string) => (
        <div className="bg-white dark:bg-slate-800 p-4 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4 sm:gap-5 transition-all active:scale-[0.98]">
            <div className={`p-2 sm:p-3 rounded-xl bg-opacity-10 ${colorClass} bg-current flex-shrink-0`}>
                {icon}
            </div>
            <div>
                <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">{title}</p>
                <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
            </div>
        </div>
    );

    const renderDashboardHome = () => {
        const totalQuizzes = (Object.values(quizzes) as QuizCollection[]).reduce((acc: number, subject: QuizCollection) => acc + Object.keys(subject).length, 0);
        const totalQuestions = (Object.values(quizzes) as QuizCollection[]).reduce((acc: number, subject: QuizCollection) => acc + (Object.values(subject) as QuizQuestion[][]).reduce((qAcc: number, q: QuizQuestion[]) => qAcc + q.length, 0), 0);
        const totalArticles = articles.length;

        return (
            <div className="animate-fade-in space-y-6 sm:space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-slate-200 dark:border-slate-800 pb-6 gap-4">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Centro de Controle</h2>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1">Bem-vindo, Administrador. Gerencie sua base de dados.</p>
                    </div>
                    <button onClick={handleResetData} className="text-[10px] font-bold text-amber-600 hover:text-amber-700 uppercase tracking-widest flex items-center gap-2 px-3 py-1.5 bg-amber-50 dark:bg-amber-900/10 rounded-full">
                         <i className="fa-solid fa-rotate-left"></i> Restaurar Fábrica
                    </button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                    {renderMetricCard("Artigos", totalArticles, <BookOpenIcon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />, "text-blue-600")}
                    {renderMetricCard("Quizzes", totalQuizzes, <QuestionMarkCircleIcon className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500" />, "text-amber-500")}
                    <div className="col-span-2 lg:col-span-1">
                        {renderMetricCard("Banco de Questões", totalQuestions, <DocumentTextIcon className="h-5 w-5 sm:h-6 sm:w-6 text-slate-500" />, "text-slate-500")}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mt-6">
                    <div className="bg-white dark:bg-slate-800 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-6 text-sm sm:text-base">Ações Rápidas</h3>
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                            <button onClick={() => setManagementView('articles')} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-400 transition-all text-left group">
                                <PlusCircleIcon className="h-5 w-5 text-blue-600 mb-2 group-active:scale-110 transition-transform" />
                                <p className="text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300">Novo Artigo</p>
                            </button>
                            <button onClick={() => setManagementView('content')} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-amber-400 transition-all text-left group">
                                <CloudUploadIcon className="h-5 w-5 text-amber-500 mb-2 group-active:scale-110 transition-transform" />
                                <p className="text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-300">Postar Arquivo</p>
                            </button>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm sm:text-base">Status do Sistema</h3>
                        <div className={`p-4 rounded-xl flex items-center justify-between ${isMaintenanceMode ? 'bg-amber-50 border border-amber-200' : 'bg-blue-50 border border-blue-200'}`}>
                             <div>
                                <p className="text-[10px] sm:text-xs font-bold text-slate-800">{isMaintenanceMode ? 'MODO MANUTENÇÃO' : 'SISTEMA ONLINE'}</p>
                                <p className="text-[9px] sm:text-[10px] text-slate-600 mt-1">{isMaintenanceMode ? 'Privado para Admins.' : 'Visível para todos.'}</p>
                             </div>
                             <button 
                                onClick={() => setMaintenanceMode(!isMaintenanceMode)}
                                className={`px-4 py-2 rounded-lg font-bold text-[9px] sm:text-[10px] uppercase tracking-wider transition-all ${isMaintenanceMode ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-blue-900 text-white hover:bg-blue-800'}`}
                             >
                                Alternar
                             </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const renderContentManagement = () => (
        <div className="animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Materiais em {selectedContentCategory}</h2>
                <button onClick={() => { setIsAddingContent(true); setEditingContent(null); }} className="w-full sm:w-auto bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-md">
                    + Adicionar Material
                </button>
            </div>
            {(isAddingContent || editingContent) ? (
                <EditContentForm 
                    itemData={editingContent || { id: `new_${Date.now()}`, title: '', description: '', type: 'PDF', url: '' }}
                    onSave={handleSaveContent}
                    onCancel={() => { setIsAddingContent(false); setEditingContent(null); }}
                />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {content[selectedContentCategory]?.map((item, index) => (
                        <div key={item.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group h-full">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-slate-50 dark:bg-slate-900 rounded-lg flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                                    <DocumentTextIcon className={`h-5 w-5 ${item.type === 'PDF' ? 'text-red-400' : item.type === 'Vídeo' ? 'text-purple-400' : 'text-blue-400'}`} />
                                </div>
                                <div className="min-w-0 flex-grow">
                                    <p className="font-bold text-slate-800 dark:text-slate-100 truncate text-sm">{item.title}</p>
                                    <p className="text-[10px] text-slate-500 line-clamp-2 mt-1 leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50 dark:border-slate-800">
                                <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest flex items-center gap-1.5">
                                    <EyeIcon className="w-3.5 h-3.5" /> Abrir
                                </a>
                                <div className="flex gap-1">
                                    <button onClick={() => setEditingContent(item)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-lg transition-all active:scale-90" title="Editar"><EditIcon className="w-4 h-4"/></button>
                                    <button onClick={() => { if(window.confirm("Remover este item definitivamente?")) setContent(prev => ({...prev, [selectedContentCategory]: prev[selectedContentCategory].filter(i => i.id !== item.id)})); }} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-all active:scale-90" title="Excluir"><TrashIcon className="w-4 h-4"/></button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {content[selectedContentCategory]?.length === 0 && (
                        <div className="col-span-full text-center py-16 bg-slate-50/50 dark:bg-slate-900/50 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                             <DocumentTextIcon className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                             <p className="text-slate-400 text-sm font-medium">Esta prateleira está vazia.</p>
                             <button onClick={() => setIsAddingContent(true)} className="mt-4 text-xs font-bold text-blue-600 hover:underline uppercase tracking-widest">Adicionar Primeiro Item</button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );

    const renderArticleManagement = () => (
        <div className="animate-fade-in">
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Gestão de Artigos</h2>
                <button onClick={() => { setIsAddingArticle(true); setEditingArticle(null); }} className="w-full sm:w-auto bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-md">
                    + Criar Artigo
                </button>
            </div>
             {(isAddingArticle || editingArticle) ? (
                 <EditArticleForm
                    articleData={editingArticle || { title: '', summary: '', imageUrl: '', category: 'HISTÓRIA' }}
                    onSave={handleSaveArticle}
                    onCancel={() => { setIsAddingArticle(false); setEditingArticle(null); setEditingArticleIndex(null); }}
                />
             ) : (
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                     {articles.map((article, index) => (
                         <div key={index} className="bg-white dark:bg-slate-800 p-3 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all group">
                             <div className="flex gap-4">
                                 <img 
                                    src={Array.isArray(article.imageUrl) ? article.imageUrl[0] : article.imageUrl} 
                                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border border-slate-100 dark:border-slate-800 flex-shrink-0"
                                    alt=""
                                 />
                                 <div className="flex-grow min-w-0">
                                     <p className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-2 leading-tight">{article.title}</p>
                                     <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest bg-slate-100 dark:bg-slate-900 text-slate-500 px-2 py-0.5 rounded-md mt-1 inline-block">{article.category}</span>
                                     <div className="flex gap-3 mt-2 sm:mt-3">
                                         <button onClick={() => { setEditingArticle(article); setEditingArticleIndex(index); }} className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter hover:underline active:scale-95">Editar</button>
                                         <button onClick={() => { if(window.confirm("Excluir artigo?")) setArticles(prev => prev.filter((_, i) => i !== index)); }} className="text-[10px] font-bold text-red-500 uppercase tracking-tighter hover:underline active:scale-95">Excluir</button>
                                     </div>
                                 </div>
                             </div>
                         </div>
                     ))}
                 </div>
             )}
        </div>
    );

    const renderQuizManagement = () => {
        if (selectedQuizTitle) {
            const questions = quizzes[selectedQuizSubject][selectedQuizTitle] || [];
            return (
                <div className="animate-fade-in">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-6 sm:mb-8 gap-4">
                        <div className="w-full">
                            <button onClick={() => setSelectedQuizTitle(null)} className="text-[9px] sm:text-[10px] font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest flex items-center gap-1 mb-2 bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded-md w-fit">
                                <i className="fa-solid fa-arrow-left"></i> Voltar
                            </button>
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white truncate">Questões: {selectedQuizTitle}</h2>
                        </div>
                        <button onClick={() => { setIsAddingQuestion(true); setEditingQuestionIndex(null); setEditingQuestion({ question: '', options: ['', '', '', ''], correctAnswer: '' });}} className="w-full sm:w-auto bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold text-[10px] sm:text-xs hover:bg-blue-800 transition-all shadow-md">
                            Nova Pergunta
                        </button>
                    </div>
                    {(editingQuestion || isAddingQuestion) ? (
                        <EditQuizForm 
                            questionData={editingQuestion!} 
                            onSave={handleSaveQuestion} 
                            onCancel={() => { setEditingQuestion(null); setEditingQuestionIndex(null); setIsAddingQuestion(false);}}
                        />
                    ) : (
                        <div className="space-y-3 sm:space-y-4">
                            {questions.map((q, index) => (
                                <div key={index} className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex justify-between items-center group">
                                    <div className="max-w-[80%] pr-2 min-w-0">
                                        <p className="text-[9px] sm:text-[10px] font-bold text-amber-500 uppercase mb-1">Questão {index + 1}</p>
                                        <p className="font-bold text-slate-800 dark:text-slate-100 text-sm sm:text-base truncate">{q.question}</p>
                                        <p className="text-[10px] sm:text-xs text-slate-500 mt-1 italic truncate">R: {q.correctAnswer}</p>
                                    </div>
                                    <div className="flex gap-1">
                                        <button onClick={() => { setEditingQuestion(q); setEditingQuestionIndex(index); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg active:scale-110"><EditIcon className="w-5 h-5"/></button>
                                        <button onClick={() => handleDeleteQuestion(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg active:scale-110"><TrashIcon className="w-5 h-5"/></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            );
        }

        const currentSubjectQuizzes = quizzes[selectedQuizSubject] || {};
        const quizTitles = Object.keys(currentSubjectQuizzes);

        return (
            <div className="animate-fade-in">
                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Quizzes de {selectedQuizSubject}</h2>
                    <button onClick={() => {
                        const newQuizTitle = prompt("Nome do novo quiz:");
                        if (newQuizTitle && newQuizTitle.trim()) {
                            setQuizzes(prev => {
                                const subjectQuizzes = { ...prev[selectedQuizSubject] };
                                if (subjectQuizzes[newQuizTitle]) { alert("Este quiz já existe."); return prev; }
                                subjectQuizzes[newQuizTitle] = [];
                                return { ...prev, [selectedQuizSubject]: subjectQuizzes };
                            });
                        }
                    }} className="w-full sm:w-auto bg-blue-900 text-white px-5 py-2.5 rounded-xl font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-md">
                        + Criar Novo Quiz
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {quizTitles.map((title) => (
                        <div key={title} className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex justify-between items-center hover:border-amber-300 transition-all group">
                            <div className="min-w-0 pr-2">
                                <p className="font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate">{title}</p>
                                <p className="text-[9px] sm:text-[10px] text-slate-500 font-bold uppercase tracking-wider">{currentSubjectQuizzes[title].length} Perguntas</p>
                            </div>
                            <div className="flex gap-1">
                                <button onClick={() => setSelectedQuizTitle(title)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg active:scale-110" title="Editar"><EditIcon className="w-5 h-5"/></button>
                                <button onClick={() => { if(window.confirm(`Excluir o quiz "${title}"?`)) setQuizzes(prev => { const s = {...prev[selectedQuizSubject]}; delete s[title]; return {...prev, [selectedQuizSubject]: s}; }); }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg active:scale-110" title="Excluir"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans overflow-x-hidden">
            {/* Header Administrativo */}
            <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 sticky top-0 z-40 px-4 sm:px-6 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-4 sm:gap-6">
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="fa-solid fa-screwdriver-wrench text-white text-sm"></i>
                        </div>
                        <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight truncate max-w-[120px] sm:max-w-none">Gestão<span className="text-amber-500 font-light">E</span>Mais</h1>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    <button 
                        onClick={() => setMaintenanceMode(!isMaintenanceMode)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider border transition-all ${
                            isMaintenanceMode 
                            ? 'bg-amber-500 text-white border-amber-600' 
                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                        }`}
                    >
                        <WrenchScrewdriverIcon className="h-3 w-3" />
                        <span className="hidden xs:inline">Maint: {isMaintenanceMode ? 'ON' : 'OFF'}</span>
                    </button>
                    <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
                    <button onClick={onLogout} className="flex items-center gap-1 text-slate-500 hover:text-red-500 transition-colors p-2 active:bg-red-50 dark:active:bg-red-900/20 rounded-lg">
                        <LogoutIcon className="h-5 w-5" />
                        <span className="text-[10px] font-bold uppercase tracking-widest hidden md:inline">Sair</span>
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative">
                <aside className="w-64 bg-slate-900 text-slate-400 p-4 hidden md:flex flex-col gap-1 overflow-y-auto">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4 mt-2 px-3">Menu Principal</p>
                    <button onClick={() => setManagementView('dashboard')} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${managementView === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 hover:text-white'}`}>
                        <ChartBarIcon className="h-5 w-5" /> Dashboard
                    </button>
                    <button onClick={() => setManagementView('articles')} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${managementView === 'articles' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 hover:text-white'}`}>
                        <BookOpenIcon className="h-5 w-5" /> Artigos
                    </button>
                    <button onClick={() => setManagementView('quizzes')} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${managementView === 'quizzes' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 hover:text-white'}`}>
                        <QuestionMarkCircleIcon className="h-5 w-5" /> Quizzes
                    </button>
                    <button onClick={() => setManagementView('content')} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${managementView === 'content' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'hover:bg-slate-800 hover:text-white'}`}>
                        <DocumentTextIcon className="h-5 w-5" /> Materiais
                    </button>
                    <div className="my-6 border-t border-slate-800 mx-3"></div>
                    {managementView === 'quizzes' && (
                        <>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 px-3">Disciplinas</p>
                            {quizSubjects.map(subject => (
                                <button key={subject} onClick={() => { setSelectedQuizSubject(subject); setSelectedQuizTitle(null);}} className={`w-full text-left px-4 py-2 text-xs rounded-lg transition-all border-l-2 ${selectedQuizSubject === subject ? 'bg-slate-800 text-amber-500 border-amber-500 font-bold' : 'border-transparent hover:text-white'}`}>
                                    {subject}
                                </button>
                            ))}
                        </>
                    )}
                    {managementView === 'content' && (
                        <>
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2 px-3">Categorias</p>
                            {contentCategories.map(cat => (
                                <button key={cat} onClick={() => setSelectedContentCategory(cat)} className={`w-full text-left px-4 py-2 text-xs rounded-lg transition-all border-l-2 ${selectedContentCategory === cat ? 'bg-slate-800 text-amber-500 border-amber-500 font-bold' : 'border-transparent hover:text-white'}`}>
                                    {cat}
                                </button>
                            ))}
                        </>
                    )}
                </aside>
                <div className="md:hidden fixed bottom-0 left-0 w-full bg-slate-900 text-slate-400 border-t border-slate-800 z-50 flex justify-around p-2">
                    <button onClick={() => setManagementView('dashboard')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${managementView === 'dashboard' ? 'text-blue-400' : ''}`}>
                        <ChartBarIcon className="h-5 w-5" />
                        <span className="text-[8px] font-bold uppercase">Home</span>
                    </button>
                    <button onClick={() => setManagementView('articles')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${managementView === 'articles' ? 'text-blue-400' : ''}`}>
                        <BookOpenIcon className="h-5 w-5" />
                        <span className="text-[8px] font-bold uppercase">Artigos</span>
                    </button>
                    <button onClick={() => setManagementView('quizzes')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${managementView === 'quizzes' ? 'text-blue-400' : ''}`}>
                        <QuestionMarkCircleIcon className="h-5 w-5" />
                        <span className="text-[8px] font-bold uppercase">Quizzes</span>
                    </button>
                    <button onClick={() => setManagementView('content')} className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${managementView === 'content' ? 'text-blue-400' : ''}`}>
                        <DocumentTextIcon className="h-5 w-5" />
                        <span className="text-[8px] font-bold uppercase">Materiais</span>
                    </button>
                </div>
                <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 mb-16 md:mb-0">
                    <div className="max-w-5xl mx-auto">
                        {managementView === 'dashboard' && renderDashboardHome()}
                        {managementView === 'quizzes' && renderQuizManagement()}
                        {managementView === 'content' && renderContentManagement()}
                        {managementView === 'articles' && renderArticleManagement()}
                    </div>
                </main>
            </div>
        </div>
    );
};

const EditQuizForm: React.FC<{ questionData: QuizQuestion; onSave: (q: QuizQuestion) => void; onCancel: () => void; }> = ({ questionData, onSave, onCancel }) => {
    const [question, setQuestion] = useState(questionData.question);
    const [options, setOptions] = useState(questionData.options);
    const [correctAnswer, setCorrectAnswer] = useState(questionData.correctAnswer);
    return (
        <form onSubmit={(e) => { e.preventDefault(); onSave({ question, options, correctAnswer }); }} className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 sm:space-y-5 animate-fade-in">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white border-b pb-3 border-slate-100 dark:border-slate-800">Editor de Questão</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase mb-2">Enunciado</label>
                    <textarea value={question} onChange={e => setQuestion(e.target.value)} required className="w-full p-3 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" rows={3} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {options.map((opt, index) => (
                        <div key={index}>
                             <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Opção {index + 1}</label>
                             <input type="text" value={opt} onChange={e => { const newO = [...options]; newO[index] = e.target.value; setOptions(newO);}} required className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-4 border-t border-slate-50 dark:border-slate-800">
                <button type="button" onClick={onCancel} className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-500 hover:bg-slate-50 active:bg-slate-100">Cancelar</button>
                <button type="submit" className="w-full sm:w-auto px-8 py-2.5 bg-blue-900 text-white rounded-xl font-bold text-[10px] sm:text-[11px] uppercase tracking-widest hover:bg-blue-800 shadow-lg active:scale-95">Salvar Questão</button>
            </div>
        </form>
    );
};

const EditContentForm: React.FC<{ itemData: ContentItem; onSave: (item: ContentItem) => void; onCancel: () => void; }> = ({ itemData, onSave, onCancel }) => {
    const [item, setItem] = useState(itemData);
    const [uploadMode, setUploadMode] = useState<'url' | 'file'>(itemData.url.startsWith('data:') ? 'file' : 'url');
    const [fileName, setFileName] = useState<string>(itemData.url.startsWith('data:') ? 'Arquivo já cadastrado' : '');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const contentTypes: ContentItemType[] = ['PDF', 'Vídeo', 'Apresentação', 'Exercício', 'Link'];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            const reader = new FileReader();
            reader.onloadend = () => {
                setItem({ ...item, url: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <form onSubmit={(e) => { e.preventDefault(); onSave(item); }} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6 animate-fade-in-scale">
             <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-4">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Gerenciar Material</h3>
                <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl">
                    <button type="button" onClick={() => setUploadMode('url')} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${uploadMode === 'url' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-400'}`}>Link URL</button>
                    <button type="button" onClick={() => setUploadMode('file')} className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${uploadMode === 'file' ? 'bg-white dark:bg-slate-800 text-amber-600 shadow-sm' : 'text-slate-400'}`}>Upload Local</button>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Título do Material</label>
                    <input type="text" value={item.title} onChange={e => setItem({...item, title: e.target.value})} required className="w-full p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Ex: Guia do Ensino Religioso" />
                </div>
                
                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Tipo de Mídia</label>
                    <select value={item.type} onChange={e => setItem({...item, type: e.target.value as ContentItemType})} className="w-full p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer">
                        {contentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{uploadMode === 'url' ? 'Endereço (URL)' : 'Arquivo do Computador'}</label>
                    {uploadMode === 'url' ? (
                        <input type="text" value={item.url} onChange={e => setItem({...item, url: e.target.value})} required className="w-full p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="https://exemplo.com/doc.pdf" />
                    ) : (
                        <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full p-3.5 bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center cursor-pointer hover:border-amber-400 transition-all active:bg-slate-100 flex items-center gap-3"
                        >
                            <div className={`p-2 rounded-lg ${fileName ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                                <CloudUploadIcon className="h-5 w-5" />
                            </div>
                            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 truncate flex-grow text-left">
                                {fileName || 'Selecionar Arquivo'}
                            </p>
                            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />
                        </div>
                    )}
                </div>

                <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Descrição Resumida</label>
                    <textarea value={item.description} onChange={e => setItem({...item, description: e.target.value})} required className="w-full p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm h-24 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" placeholder="Breve explicação sobre o conteúdo do material..." />
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-slate-50 dark:border-slate-800">
                <button type="button" onClick={onCancel} className="px-8 py-3 rounded-2xl font-bold text-[10px] uppercase tracking-widest text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Cancelar</button>
                <button type="submit" className="px-10 py-3 bg-blue-900 text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-blue-800 shadow-xl shadow-blue-900/20 active:scale-95 transition-all">Publicar Material</button>
            </div>
        </form>
    );
};

const EditArticleForm: React.FC<{ articleData: Article; onSave: (article: Article) => void; onCancel: () => void; }> = ({ articleData, onSave, onCancel }) => {
    const [article, setArticle] = useState({...articleData, imageUrl: Array.isArray(articleData.imageUrl) ? articleData.imageUrl.join(', ') : articleData.imageUrl});
    const [uploadMode, setUploadMode] = useState<'url' | 'file'>('url');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const subjects = ['HISTÓRIA', 'GEOGRAFIA', 'SOCIOLOGIA', 'FILOSOFIA', 'ENSINO RELIGIOSO'];
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => { setArticle({ ...article, imageUrl: reader.result as string }); };
            reader.readAsDataURL(file);
        }
    };
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const urls = article.imageUrl.split(',').map(url => url.trim()).filter(url => url !== '');
        onSave({ ...article, imageUrl: urls.length > 1 ? urls : urls[0] || '' });
    };
    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 sm:space-y-5 animate-fade-in">
             <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white border-b pb-3 border-slate-100 dark:border-slate-800">Editor de Artigo</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase mb-2">Título</label>
                    <input type="text" value={article.title} onChange={e => setArticle({...article, title: e.target.value})} required className="w-full p-3 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                    <label className="block text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase mb-2">Disciplina</label>
                    <select value={article.category} onChange={e => setArticle({...article, category: e.target.value})} className="w-full p-3 bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none">
                        {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-4 border-t border-slate-50 dark:border-slate-800">
                <button type="button" onClick={onCancel} className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-500 active:bg-slate-100">Cancelar</button>
                <button type="submit" className="w-full sm:w-auto px-8 py-2.5 bg-blue-900 text-white rounded-xl font-bold text-[10px] sm:text-[11px] uppercase tracking-widest hover:bg-blue-800 shadow-lg active:scale-95">Salvar</button>
            </div>
        </form>
    );
};

export default AdminDashboard;
