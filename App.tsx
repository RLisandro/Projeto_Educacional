
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import FeaturedArticle from './components/FeaturedArticle';
import ArticleCard from './components/ArticleCard';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ChatbotModal from './components/ChatbotModal';
import SummaryModal from './components/SummaryModal';
import SummaryToolModal from './components/SummaryToolModal';
import TranslationModal from './components/TranslationModal';
import Quiz from './components/Quiz';
import AuthPage from './components/AuthPage';
import TeacherPanel from './components/TeacherPanel';
import TextCorrectorModal from './components/TextCorrectorModal';
import Pagination from './components/Pagination';
import SubjectExplainer from './components/SubjectExplainer';
import AIToolsCard from './components/AIToolsCard';
import ContentModal from './components/ContentModal';
import ScrollToTopButton from './components/ScrollToTopButton';
import MaintenancePage from './components/MaintenancePage';
import WelcomeToast from './components/WelcomeToast';
import FAQSection from './components/FAQSection';
import BetaBanner from './components/BetaBanner';
import type { Article, Subject, QuizCollection, ContentCollection, ContentCategory } from './types';
import { quizzes as initialQuizzes } from './data/quizData';
import { initialContent } from './data/contentData';

// Carregamento defensivo para evitar falhas de inicialização do app
const loadState = <T,>(key: string, fallback: T): T => {
    try {
        const saved = localStorage.getItem(key);
        if (!saved || saved === 'undefined' || saved === 'null') return fallback;
        return JSON.parse(saved) as T;
    } catch (e) {
        console.error(`Erro ao carregar ${key}:`, e);
        localStorage.removeItem(key);
        return fallback;
    }
};

const App: React.FC = () => {
    // Estados de interface
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
    const [isSummaryToolModalOpen, setIsSummaryToolModalOpen] = useState(false);
    const [isTranslationModalOpen, setIsTranslationModalOpen] = useState(false);
    const [isCorrectorModalOpen, setIsCorrectorModalOpen] = useState(false);
    const [articleToSummarize, setArticleToSummarize] = useState<Article | null>(null);
    const [isContentModalOpen, setIsContentModalOpen] = useState(false);
    const [isTeacherPanelOpen, setIsTeacherPanelOpen] = useState(false);
    const [teacherPanelTab, setTeacherPanelTab] = useState<'lesson-plan' | 'articles' | 'quizzes' | 'content' | 'settings'>('lesson-plan');
    const [authInitialRole, setAuthInitialRole] = useState<'professor' | 'aluno'>('aluno');
    const [selectedContentCategory, setSelectedContentCategory] = useState<ContentCategory | null>(null);
    
    // Estados de dados e preferências
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
    const [searchQuery, setSearchQuery] = useState('');
    const [isProfessor, setIsProfessor] = useState(() => localStorage.getItem('userRole') === 'professor');
    const [currentUser, setCurrentUser] = useState<{name: string, email: string, role?: 'professor' | 'aluno', avatar?: string} | null>(() => loadState('currentUser', null));
    const [isMaintenanceMode, setIsMaintenanceMode] = useState(() => localStorage.getItem('maintenanceMode') === 'true');
    const [showWelcomeToast, setShowWelcomeToast] = useState(false);
    
    const [appQuizzes, setAppQuizzes] = useState<Record<string, QuizCollection>>(() => loadState('appQuizzes', initialQuizzes));
    const [appContent, setAppContent] = useState<ContentCollection>(() => loadState('appContent', initialContent));
    const [articles, setArticles] = useState<Article[]>(() => loadState('articles', [
        { title: 'Guerra Fria: A Batalha Ideológica', summary: 'Entenda o confronto entre EUA e URSS.', imageUrl: 'https://picsum.photos/seed/berlin/400/200', category: 'HISTÓRIA' },
        { title: 'Biomas Brasileiros', summary: 'A diversidade da flora e fauna nacional.', imageUrl: 'https://picsum.photos/seed/amazonia/400/200', category: 'GEOGRAFIA' }
    ]));

    const [currentPage, setCurrentPage] = useState(1);
    const ARTICLES_PER_PAGE = 6;

    const subjects: Subject[] = [
        { name: 'GEOGRAFIA' }, { name: 'HISTÓRIA' }, { name: 'SOCIOLOGIA' }, { name: 'FILOSOFIA' }, { name: 'ENSINO RELIGIOSO' }
    ];
    
    const [selectedSubject, setSelectedSubject] = useState<string>(subjects[0].name);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('maintenanceMode', String(isMaintenanceMode));
    }, [isMaintenanceMode]);

    const handleLoginSuccess = (role: 'professor' | 'aluno', userData?: { name: string; email: string; avatar?: string }) => {
        const baseUser = userData || { name: role === 'professor' ? 'Docente' : 'Estudante', email: '' };
        const user = { ...baseUser, role };
        if (role === 'professor') {
            setIsProfessor(true);
            localStorage.setItem('userRole', 'professor');
        } else {
            setIsProfessor(false);
            localStorage.setItem('userRole', 'aluno');
        }
        setCurrentUser(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        setIsAuthOpen(false);
        setShowWelcomeToast(true);
    };

    const handleLogout = () => {
        setIsProfessor(false);
        setIsTeacherPanelOpen(false);
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
        localStorage.removeItem('userRole');
        window.location.reload();
    };

    const filteredArticles = useMemo(() => {
        const normalizeText = (text: string) =>
            text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
        const query = normalizeText(searchQuery);
        if (query) {
            return articles.filter(a =>
                normalizeText(a.title).includes(query) ||
                normalizeText(a.summary).includes(query) ||
                normalizeText(a.category).includes(query)
            );
        }
        return articles.filter(a => a.category === selectedSubject);
    }, [articles, searchQuery, selectedSubject]);

    // ORDEM DE RENDERIZAÇÃO (Para evitar telas brancas)
    
    // 1. Se estiver fazendo login, mostra a tela de autenticação
    if (isAuthOpen) {
        return <AuthPage onLoginSuccess={handleLoginSuccess} onCancel={() => setIsAuthOpen(false)} initialRole={authInitialRole} />;
    }

    // 2. Se estiver em manutenção (e não for professor), mostra aviso
    if (isMaintenanceMode && !isProfessor) {
        return <MaintenancePage onTeacherLoginClick={() => { setAuthInitialRole('professor'); setIsAuthOpen(true); }} />;
    }

    // 4. Portal Público Normal
    return (
        <div className="flex flex-col min-h-screen text-gray-800 dark:text-gray-200 animate-fade-in">
            <BetaBanner />
            {showWelcomeToast && <WelcomeToast userName={currentUser?.name || 'Visitante'} onClose={() => setShowWelcomeToast(false)} />}

            <Header 
                theme={theme} toggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')} 
                onNavLinkClick={(c) => { setSelectedContentCategory(c); setIsContentModalOpen(true); }}
                onTranslateClick={() => setIsTranslationModalOpen(true)}
                onLoginClick={() => setIsAuthOpen(true)} 
                currentUser={currentUser} onLogout={handleLogout}
                searchQuery={searchQuery} onSearch={setSearchQuery}
            />
            
            <Navbar subjects={subjects} selectedSubject={selectedSubject} onSubjectSelect={setSelectedSubject} onNavLinkClick={(c) => { setSelectedContentCategory(c); setIsContentModalOpen(true); }} />

            {isProfessor && (
                <div className="bg-gradient-to-r from-stone-600 to-stone-700 text-white shadow-md">
                    <div className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-sm font-bold">
                            <span className="px-2 py-0.5 bg-white/20 rounded text-xs uppercase tracking-wider">Exclusivo Professor</span>
                            <span>Você tem acesso completo à Área do Aluno + ferramentas docentes.</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                onClick={() => { setTeacherPanelTab('lesson-plan'); setIsTeacherPanelOpen(true); }}
                                className="px-3 py-1.5 bg-white text-orange-700 hover:bg-orange-50 font-bold text-xs rounded-lg shadow-sm transition-colors"
                            >
                                Plano de Aula
                            </button>
                            <button
                                onClick={() => { setTeacherPanelTab('articles'); setIsTeacherPanelOpen(true); }}
                                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-lg transition-colors"
                            >
                                Gerenciar Artigos
                            </button>
                            <button
                                onClick={() => { setTeacherPanelTab('quizzes'); setIsTeacherPanelOpen(true); }}
                                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-lg transition-colors"
                            >
                                Gerenciar Quizzes
                            </button>
                            <button
                                onClick={() => { setTeacherPanelTab('content'); setIsTeacherPanelOpen(true); }}
                                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-lg transition-colors"
                            >
                                Materiais
                            </button>
                            <button
                                onClick={() => { setTeacherPanelTab('settings'); setIsTeacherPanelOpen(true); }}
                                className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-lg transition-colors"
                            >
                                Configurações
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <main className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
                <div className="lg:col-span-2 space-y-8">
                    {!searchQuery && (
                        <>
                            <SubjectExplainer selectedSubject={selectedSubject} subjects={subjects} onSubjectSelect={setSelectedSubject} />
                            <AIToolsCard onChatbotClick={() => setIsModalOpen(true)} onSummaryClick={() => setIsSummaryToolModalOpen(true)} onTranslateClick={() => setIsTranslationModalOpen(true)} onCorrectorClick={() => setIsCorrectorModalOpen(true)} />
                            <FeaturedArticle article={articles[0]} onRequestSummary={(a) => { setArticleToSummarize(a); setIsSummaryModalOpen(true); }} />
                        </>
                    )}
                    <div id="articles-section" className="scroll-mt-48">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{searchQuery ? 'Resultados da Busca' : 'Mais Recentes'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredArticles.slice((currentPage-1)*ARTICLES_PER_PAGE, currentPage*ARTICLES_PER_PAGE).map((a, i) => (
                                <ArticleCard key={i} article={a} onRequestSummary={(art) => { setArticleToSummarize(art); setIsSummaryModalOpen(true); }} />
                            ))}
                        </div>
                        <Pagination currentPage={currentPage} totalPages={Math.ceil(filteredArticles.length/ARTICLES_PER_PAGE)} onPageChange={setCurrentPage} />
                    </div>
                    {!searchQuery && <Quiz quizzes={appQuizzes} selectedSubject={selectedSubject} subjects={subjects} onSubjectSelect={setSelectedSubject} />}
                    <FAQSection />
                </div>
                <Sidebar mostRead={[]} selectedSubject={selectedSubject} subjects={subjects} onSubjectSelect={setSelectedSubject} />
            </main>

            <Footer onTeacherClick={() => { setAuthInitialRole('professor'); setIsAuthOpen(true); }} />
            {isProfessor && (
                <TeacherPanel
                    isOpen={isTeacherPanelOpen}
                    onClose={() => setIsTeacherPanelOpen(false)}
                    initialTab={teacherPanelTab}
                    isMaintenanceMode={isMaintenanceMode}
                    setMaintenanceMode={setIsMaintenanceMode}
                    quizzes={appQuizzes}
                    setQuizzes={setAppQuizzes}
                    content={appContent}
                    setContent={setAppContent}
                    articles={articles}
                    setArticles={setArticles}
                />
            )}
            <ChatbotModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} subjects={subjects} />
            <SummaryModal isOpen={isSummaryModalOpen} onClose={() => setIsSummaryModalOpen(false)} article={articleToSummarize} />
            <SummaryToolModal isOpen={isSummaryToolModalOpen} onClose={() => setIsSummaryToolModalOpen(false)} />
            <TranslationModal isOpen={isTranslationModalOpen} onClose={() => setIsTranslationModalOpen(false)} />
            <TextCorrectorModal isOpen={isCorrectorModalOpen} onClose={() => setIsCorrectorModalOpen(false)} />
            <ContentModal isOpen={isContentModalOpen} onClose={() => setIsContentModalOpen(false)} category={selectedContentCategory} items={selectedContentCategory ? appContent[selectedContentCategory] : []} />
            <ScrollToTopButton />
        </div>
    );
};

export default App;
