
import React, { useState } from 'react';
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


    // Quiz handlers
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
        if (!selectedQuizTitle || !window.confirm("Tem certeza que deseja excluir esta pergunta?")) return;
        setQuizzes(prev => {
            const subjectQuizzes = { ...prev[selectedQuizSubject] };
            subjectQuizzes[selectedQuizTitle] = subjectQuizzes[selectedQuizTitle].filter((_, i) => i !== index);
            return { ...prev, [selectedQuizSubject]: subjectQuizzes };
        });
    };

    // Content handlers
    const handleSaveContent = (item: ContentItem) => {
        setContent(prev => {
            const categoryItems = [...prev[selectedContentCategory]];
            const existingIndex = categoryItems.findIndex(i => i.id === item.id);
            if (existingIndex > -1) {
                categoryItems[existingIndex] = item;
            } else {
                categoryItems.push(item);
            }
            return { ...prev, [selectedContentCategory]: categoryItems };
        });
        setEditingContent(null);
        setIsAddingContent(false);
    };

    const handleDeleteContent = (itemId: string) => {
        if (!window.confirm("Tem certeza que deseja excluir este item?")) return;
        setContent(prev => ({
            ...prev,
            [selectedContentCategory]: prev[selectedContentCategory].filter(item => item.id !== itemId),
        }));
    };

    // Article handlers
    const handleSaveArticle = (article: Article) => {
        setArticles(prev => {
            const newArticles = [...prev];
            if (editingArticleIndex !== null) {
                newArticles[editingArticleIndex] = article;
            } else {
                newArticles.push(article);
            }
            return newArticles;
        });
        setEditingArticle(null);
        setEditingArticleIndex(null);
        setIsAddingArticle(false);
    };

    const handleDeleteArticle = (index: number) => {
        if (!window.confirm("Tem certeza que deseja excluir este artigo?")) return;
        setArticles(prev => prev.filter((_, i) => i !== index));
    };

    // Reset Data Handler
    const handleResetData = () => {
        if (window.confirm("ATENÇÃO: Isso irá apagar todas as alterações feitas (novos artigos, quizzes, etc) e restaurar o conteúdo original do site. Deseja continuar?")) {
            localStorage.clear();
            window.location.reload();
        }
    };

    // RENDER FUNCTIONS
    const renderDashboardHome = () => {
        const totalQuizzes = Object.values(quizzes).reduce((acc: number, subject: QuizCollection) => acc + Object.keys(subject).length, 0);
        const totalQuestions = Object.values(quizzes).reduce((acc: number, subject: QuizCollection) => acc + Object.values(subject).reduce((qAcc: number, q: QuizQuestion[]) => qAcc + q.length, 0), 0);
        const contentCounts = Object.entries(content).map(([category, items]) => ({
            category: category as ContentCategory,
            count: (items as ContentItem[]).length
        }));
        const totalArticles = articles.length;

        return (
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Visão Geral</h2>
                    <button 
                        onClick={handleResetData}
                        className="text-red-600 hover:text-red-800 text-sm font-semibold underline"
                    >
                        Restaurar Dados de Fábrica
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <div className="flex items-center">
                            <BookOpenIcon className="h-10 w-10 text-purple-500" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total de Artigos</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalArticles}</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <div className="flex items-center">
                            <QuestionMarkCircleIcon className="h-10 w-10 text-blue-500" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total de Quizzes</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalQuizzes}</p>
                            </div>
                        </div>
                    </div>
                     <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <div className="flex items-center">
                            <DocumentTextIcon className="h-10 w-10 text-green-500" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total de Perguntas</p>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalQuestions}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-8">
                     <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Itens de Conteúdo por Categoria</h3>
                     <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                         <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                             {contentCounts.map(({ category, count }) => (
                                <li key={category} className="py-3 flex justify-between items-center">
                                    <p className="font-semibold text-gray-700 dark:text-gray-300">{category}</p>
                                    <p className="font-bold text-lg text-blue-600 dark:text-blue-400">{count}</p>
                                </li>
                            ))}
                         </ul>
                     </div>
                </div>
            </div>
        );
    };
    
    const renderContentManagement = () => (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gerenciar Conteúdo</h2>
                <button onClick={() => { setIsAddingContent(true); setEditingContent(null); }} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-600 transition-colors">
                    <PlusCircleIcon className="h-5 w-5" /> Adicionar Conteúdo
                </button>
            </div>
            {(isAddingContent || editingContent) ? (
                <EditContentForm 
                    itemData={editingContent || { id: `new_${Date.now()}`, title: '', description: '', type: 'PDF', url: '' }}
                    onSave={handleSaveContent}
                    onCancel={() => { setIsAddingContent(false); setEditingContent(null); }}
                />
            ) : (
                <div className="space-y-4">
                    {content[selectedContentCategory]?.map(item => (
                        <div key={item.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{item.title} <span className="text-xs font-normal bg-gray-200 dark:bg-gray-600 px-2 py-0.5 rounded-full">{item.type}</span></p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.description}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setEditingContent(item)} className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-full"><EditIcon /></button>
                                <button onClick={() => handleDeleteContent(item.id)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full"><TrashIcon /></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderQuizManagement = () => (
      selectedQuizTitle ? renderQuestionList() : renderQuizList()
    );

    const renderQuizList = () => {
         const currentSubjectQuizzes = quizzes[selectedQuizSubject] || {};
        const quizTitles = Object.keys(currentSubjectQuizzes);

        return (
            <div>
                 <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Quizzes de {selectedQuizSubject}</h2>
                    <button onClick={() => {
                        const newQuizTitle = prompt("Digite o nome do novo quiz:");
                        if (newQuizTitle && newQuizTitle.trim() !== "") {
                            setQuizzes(prev => {
                                const subjectQuizzes = { ...prev[selectedQuizSubject] };
                                if (subjectQuizzes[newQuizTitle]) {
                                    alert("Um quiz com este nome já existe."); return prev;
                                }
                                subjectQuizzes[newQuizTitle] = [];
                                return { ...prev, [selectedQuizSubject]: subjectQuizzes };
                            });
                        }
                    }} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-600 transition-colors">
                        <PlusCircleIcon className="h-5 w-5" /> Adicionar Quiz
                    </button>
                </div>
                <div className="space-y-4">
                    {quizTitles.map((title) => (
                        <div key={title} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
                            <div>
                                <p className="font-semibold">{title}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{currentSubjectQuizzes[title].length} perguntas</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setSelectedQuizTitle(title)} className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-full" title="Editar perguntas"><EditIcon /></button>
                                <button onClick={() => {
                                    if (window.confirm(`Tem certeza que deseja excluir o quiz "${title}" e todas as suas perguntas?`)) {
                                        setQuizzes(prev => {
                                            const subjectQuizzes = { ...prev[selectedQuizSubject] };
                                            delete subjectQuizzes[title];
                                            return { ...prev, [selectedQuizSubject]: subjectQuizzes };
                                        });
                                    }
                                }} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full" title="Excluir quiz"><TrashIcon /></button>
                            </div>
                        </div>
                    ))}
                    {quizTitles.length === 0 && <p>Nenhum quiz encontrado para esta matéria.</p>}
                </div>
            </div>
        );
    };

    const renderQuestionList = () => {
        if (!selectedQuizTitle) return null;
        const questions = quizzes[selectedQuizSubject][selectedQuizTitle] || [];

        return (
            <div>
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <button onClick={() => setSelectedQuizTitle(null)} className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-2">&larr; Voltar para a lista de quizzes</button>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Editando Quiz: {selectedQuizTitle}</h2>
                    </div>
                    <button onClick={() => { setIsAddingQuestion(true); setEditingQuestionIndex(null); setEditingQuestion({ question: '', options: ['', '', '', ''], correctAnswer: '' });}} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-600 transition-colors">
                        <PlusCircleIcon className="h-5 w-5" /> Adicionar Pergunta
                    </button>
                </div>
                 {(editingQuestion || isAddingQuestion) ? (
                    <EditQuizForm 
                        questionData={editingQuestion!} 
                        onSave={handleSaveQuestion} 
                        onCancel={() => { setEditingQuestion(null); setEditingQuestionIndex(null); setIsAddingQuestion(false);}}
                    />
                ) : (
                    <div className="space-y-4">
                        {questions.map((q, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">{index + 1}. {q.question}</p>
                                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">Resposta: {q.correctAnswer}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditingQuestion(q); setEditingQuestionIndex(index); }} className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-full"><EditIcon /></button>
                                    <button onClick={() => handleDeleteQuestion(index)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full"><TrashIcon /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                 )}
            </div>
        );
    };

    const renderArticleManagement = () => (
        <div>
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Gerenciar Artigos</h2>
                <button onClick={() => { setIsAddingArticle(true); setEditingArticle(null); }} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-green-600 transition-colors">
                    <PlusCircleIcon className="h-5 w-5" /> Adicionar Artigo
                </button>
            </div>
             {(isAddingArticle || editingArticle) ? (
                 <EditArticleForm
                    articleData={editingArticle || { title: '', summary: '', imageUrl: '', category: 'HISTÓRIA' }}
                    onSave={handleSaveArticle}
                    onCancel={() => { setIsAddingArticle(false); setEditingArticle(null); setEditingArticleIndex(null); }}
                />
             ) : (
                 <div className="space-y-4">
                     {articles.map((article, index) => (
                         <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
                             <div className="flex items-center gap-4">
                                 <img 
                                    src={Array.isArray(article.imageUrl) ? article.imageUrl[0] : article.imageUrl} 
                                    alt={article.title} 
                                    className="w-16 h-16 object-cover rounded-md"
                                 />
                                 <div>
                                     <p className="font-semibold">{article.title}</p>
                                     <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-0.5 rounded-full">{article.category}</span>
                                 </div>
                             </div>
                             <div className="flex gap-2">
                                 <button onClick={() => { setEditingArticle(article); setEditingArticleIndex(index); }} className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-full"><EditIcon /></button>
                                 <button onClick={() => handleDeleteArticle(index)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full"><TrashIcon /></button>
                             </div>
                         </div>
                     ))}
                 </div>
             )}
        </div>
    );

    const renderMainContent = () => {
        switch(managementView) {
            case 'dashboard': return renderDashboardHome();
            case 'quizzes': return renderQuizManagement();
            case 'content': return renderContentManagement();
            case 'articles': return renderArticleManagement();
            default: return renderDashboardHome();
        }
    };
    

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-20">
                <div className="container mx-auto px-4 h-16 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                             <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <linearGradient id="logoGradientLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2563eb" /><stop offset="100%" stopColor="#ea580c" /></linearGradient>
                                    <linearGradient id="logoGradientDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#60a5fa" /><stop offset="100%" stopColor="#fb923c" /></linearGradient>
                                </defs>
                                <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" className="fill-[url(#logoGradientLight)] dark:fill-[url(#logoGradientDark)]" />
                            </svg>
                            <span className="text-xl font-bold text-gradient">Portal do Gestor</span>
                        </div>
                        <nav className="hidden md:flex items-center gap-2">
                           <button onClick={() => setManagementView('dashboard')} className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${managementView === 'dashboard' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                               <ChartBarIcon className="h-5 w-5" />
                               Dashboard
                           </button>
                           <button onClick={() => setManagementView('articles')} className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${managementView === 'articles' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                               <BookOpenIcon className="h-5 w-5" />
                               Artigos
                           </button>
                           <button onClick={() => setManagementView('quizzes')} className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${managementView === 'quizzes' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                               <QuestionMarkCircleIcon className="h-5 w-5" />
                               Quizzes
                           </button>
                           <button onClick={() => setManagementView('content')} className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${managementView === 'content' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-200' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                               <DocumentTextIcon className="h-5 w-5" />
                               Conteúdo
                           </button>
                        </nav>
                    </div>
                     <div className="flex items-center gap-4">
                        <button 
                            onClick={() => setMaintenanceMode(!isMaintenanceMode)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                                isMaintenanceMode 
                                ? 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800' 
                                : 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800'
                            }`}
                            title={isMaintenanceMode ? "Site em modo de manutenção (Apenas Admin vê o painel)" : "Site Online"}
                        >
                            <WrenchScrewdriverIcon className="h-4 w-4" />
                            {isMaintenanceMode ? 'Manutenção ATIVA' : 'Site Online'}
                        </button>
                        <a href="/" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                            <EyeIcon className="h-5 w-5" /> Ver Site
                        </a>
                        <button onClick={onLogout} className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors">
                            <LogoutIcon className="h-5 w-5" /> Sair
                        </button>
                    </div>
                </div>
            </header>
            <div className="flex flex-1">
                {managementView !== 'dashboard' && (
                     <aside className="w-64 bg-white dark:bg-gray-800 shadow-md p-4 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto">
                        <h3 className="px-2 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                            {managementView === 'quizzes' ? 'Matérias' : (managementView === 'articles' ? 'Opções' : 'Categorias')}
                        </h3>
                        {managementView === 'quizzes' && quizSubjects.map(subject => (
                            <button key={subject} onClick={() => { setSelectedQuizSubject(subject); setSelectedQuizTitle(null);}} className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${selectedQuizSubject === subject ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                                {subject}
                            </button>
                        ))}
                         {managementView === 'content' && contentCategories.map(cat => (
                            <button key={cat} onClick={() => setSelectedContentCategory(cat)} className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${selectedContentCategory === cat ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                                {cat}
                            </button>
                        ))}
                         {managementView === 'articles' && (
                             <button className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors bg-blue-600 text-white`}>
                                 Todos os Artigos
                             </button>
                         )}
                    </aside>
                )}
                 <main className="flex-1 p-8 overflow-y-auto">
                    {renderMainContent()}
                </main>
            </div>
        </div>
    );
};

// Edit forms
interface EditQuizFormProps { questionData: QuizQuestion; onSave: (q: QuizQuestion) => void; onCancel: () => void; }
const EditQuizForm: React.FC<EditQuizFormProps> = ({ questionData, onSave, onCancel }) => {
    const [question, setQuestion] = useState(questionData.question);
    const [options, setOptions] = useState(questionData.options);
    const [correctAnswer, setCorrectAnswer] = useState(questionData.correctAnswer);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!correctAnswer || !options.includes(correctAnswer)) {
            alert("A resposta correta deve ser uma das opções."); return;
        }
        onSave({ question, options, correctAnswer });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">{questionData.question ? 'Editar Pergunta' : 'Adicionar Nova Pergunta'}</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Pergunta</label>
                    <input type="text" value={question} onChange={e => setQuestion(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md" />
                </div>
                {options.map((opt, index) => (
                    <div key={index}>
                        <label className="block text-sm font-medium mb-1">Opção {index + 1}</label>
                        <input type="text" value={opt} onChange={e => { const newO = [...options]; newO[index] = e.target.value; setOptions(newO);}} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md" />
                    </div>
                ))}
                 <div>
                    <label className="block text-sm font-medium mb-1">Resposta Correta</label>
                     <select value={correctAnswer} onChange={e => setCorrectAnswer(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md">
                        <option value="" disabled>Selecione a resposta correta</option>
                        {options.map((opt, index) => ( opt.trim() && <option key={index} value={opt}>{opt}</option>))}
                    </select>
                </div>
            </div>
            <div className="flex justify-end gap-4 mt-6">
                <button type="button" onClick={onCancel} className="bg-gray-200 dark:bg-gray-600 px-4 py-2 rounded-md font-semibold hover:bg-gray-300 dark:hover:bg-gray-500">Cancelar</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700">Salvar</button>
            </div>
        </form>
    );
};

interface EditContentFormProps { itemData: ContentItem; onSave: (item: ContentItem) => void; onCancel: () => void; }
const EditContentForm: React.FC<EditContentFormProps> = ({ itemData, onSave, onCancel }) => {
    const [item, setItem] = useState(itemData);
    const contentTypes: ContentItemType[] = ['PDF', 'Vídeo', 'Apresentação', 'Exercício', 'Link'];
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setItem({ ...item, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(item);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
             <h3 className="text-xl font-bold mb-4">{itemData.title ? 'Editar Conteúdo' : 'Adicionar Novo Conteúdo'}</h3>
             <div className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium mb-1">Título</label>
                    <input id="title" name="title" type="text" value={item.title} onChange={handleChange} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md" />
                </div>
                 <div>
                    <label htmlFor="description" className="block text-sm font-medium mb-1">Descrição</label>
                    <textarea id="description" name="description" value={item.description} onChange={handleChange} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md h-24" />
                </div>
                 <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="type" className="block text-sm font-medium mb-1">Tipo de Conteúdo</label>
                        <select id="type" name="type" value={item.type} onChange={handleChange} className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md">
                            {contentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="url" className="block text-sm font-medium mb-1">URL (Link do arquivo ou vídeo)</label>
                        <input id="url" name="url" type="text" value={item.url} onChange={handleChange} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md" placeholder="https://..." />
                    </div>
                 </div>
            </div>
            <div className="flex justify-end gap-4 mt-6">
                <button type="button" onClick={onCancel} className="bg-gray-200 dark:bg-gray-600 px-4 py-2 rounded-md font-semibold hover:bg-gray-300 dark:hover:bg-gray-500">Cancelar</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700">Salvar</button>
            </div>
        </form>
    );
};

interface EditArticleFormProps { articleData: Article; onSave: (article: Article) => void; onCancel: () => void; }
const EditArticleForm: React.FC<EditArticleFormProps> = ({ articleData, onSave, onCancel }) => {
    const [title, setTitle] = useState(articleData.title);
    const [summary, setSummary] = useState(articleData.summary);
    const [category, setCategory] = useState(articleData.category || 'HISTÓRIA');
    // For editing, we join arrays into a string. For saving, we split them back.
    const [imageUrl, setImageUrl] = useState(Array.isArray(articleData.imageUrl) ? articleData.imageUrl.join(', ') : articleData.imageUrl);
    
    const subjects = ['HISTÓRIA', 'GEOGRAFIA', 'SOCIOLOGIA', 'FILOSOFIA'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Check if multiple URLs are provided (separated by comma)
        const urls = imageUrl.split(',').map(url => url.trim()).filter(url => url !== '');
        const finalImage = urls.length > 1 ? urls : urls[0] || '';
        
        onSave({ title, summary, category, imageUrl: finalImage });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
             <h3 className="text-xl font-bold mb-4">{articleData.title ? 'Editar Artigo' : 'Adicionar Novo Artigo'}</h3>
             <div className="space-y-4">
                <div>
                    <label htmlFor="article-title" className="block text-sm font-medium mb-1">Título</label>
                    <input id="article-title" type="text" value={title} onChange={e => setTitle(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md" />
                </div>
                 <div>
                    <label htmlFor="article-category" className="block text-sm font-medium mb-1">Matéria</label>
                    <select id="article-category" value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md">
                        {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="article-summary" className="block text-sm font-medium mb-1">Resumo</label>
                    <textarea id="article-summary" value={summary} onChange={e => setSummary(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md h-24" />
                </div>
                 <div>
                    <label htmlFor="article-image" className="block text-sm font-medium mb-1">URL da Imagem (separe por vírgula para múltiplas)</label>
                    <input id="article-image" type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required className="w-full p-2 bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md" placeholder="https://..." />
                </div>
            </div>
            <div className="flex justify-end gap-4 mt-6">
                <button type="button" onClick={onCancel} className="bg-gray-200 dark:bg-gray-600 px-4 py-2 rounded-md font-semibold hover:bg-gray-300 dark:hover:bg-gray-500">Cancelar</button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-700">Salvar</button>
            </div>
        </form>
    );
};


export default AdminDashboard;
