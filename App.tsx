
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
import AdminDashboard from './components/AdminDashboard';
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
    const [articleToSummarize, setArticleToSummarize] = useState<Article | null>(null);
    const [isContentModalOpen, setIsContentModalOpen] = useState(false);
    const [selectedContentCategory, setSelectedContentCategory] = useState<ContentCategory | null>(null);
    
    // Estados de dados e preferências
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
    const [searchQuery, setSearchQuery] = useState('');
    const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('isAdmin') === 'true');
    const [currentUser, setCurrentUser] = useState<{name: string, email: string} | null>(() => loadState('currentUser', null));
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

    const handleLoginSuccess = (role: 'admin' | 'user', userData?: { name: string; email: string }) => {
        const user = userData || { name: role === 'admin' ? 'Administrador' : 'Estudante', email: '' };
        if (role === 'admin') {
            setIsAdmin(true);
            localStorage.setItem('isAdmin', 'true');
        } else {
            setIsAdmin(false);
            localStorage.setItem('isAdmin', 'false');
        }
        setCurrentUser(user);
        localStorage.setItem('currentUser', JSON.stringify(user));
        setIsAuthOpen(false);
        setShowWelcomeToast(true);
    };

    const handleLogout = () => {
        setIsAdmin(false);
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isAdmin');
        window.location.reload();
    };

    const filteredArticles = useMemo(() => {
        const query = searchQuery.toLowerCase().trim();
        if (query) {
            return articles.filter(a => a.title.toLowerCase().includes(query) || a.summary.toLowerCase().includes(query));
        }
        return articles.filter(a => a.category === selectedSubject);
    }, [articles, searchQuery, selectedSubject]);

    // ORDEM DE RENDERIZAÇÃO (Para evitar telas brancas)
    
    // 1. Se estiver fazendo login, mostra a tela Senac
    if (isAuthOpen) {
        return <AuthPage onLoginSuccess={handleLoginSuccess} onCancel={() => setIsAuthOpen(false)} />;
    }

    // 2. Se for admin logado, mostra o Painel de Controle
    if (isAdmin) {
        return (
            <AdminDashboard 
                isAdmin={isAdmin} 
                isMaintenanceMode={isMaintenanceMode} 
                setMaintenanceMode={setIsMaintenanceMode} 
                quizzes={appQuizzes} 
                setQuizzes={setAppQuizzes} 
                content={appContent} 
                setContent={setAppContent} 
                articles={articles} 
                setArticles={setArticles} 
                onLogout={handleLogout} 
            />
        );
    }

    // 3. Se estiver em manutenção (e não for admin), mostra aviso
    if (isMaintenanceMode) {
        return <MaintenancePage onAdminLoginClick={() => setIsAuthOpen(true)} />;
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

            <main className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
                <div className="lg:col-span-2 space-y-8">
                    {!searchQuery && (
                        <>
                            <SubjectExplainer selectedSubject={selectedSubject} subjects={subjects} onSubjectSelect={setSelectedSubject} />
                            <AIToolsCard onChatbotClick={() => setIsModalOpen(true)} onSummaryClick={() => setIsSummaryToolModalOpen(true)} onTranslateClick={() => setIsTranslationModalOpen(true)} />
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

            <Footer onAdminClick={() => setIsAuthOpen(true)} />
            <ChatbotModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} subjects={subjects} />
            <SummaryModal isOpen={isSummaryModalOpen} onClose={() => setIsSummaryModalOpen(false)} article={articleToSummarize} />
            <SummaryToolModal isOpen={isSummaryToolModalOpen} onClose={() => setIsSummaryToolModalOpen(false)} />
            <TranslationModal isOpen={isTranslationModalOpen} onClose={() => setIsTranslationModalOpen(false)} />
            <ContentModal isOpen={isContentModalOpen} onClose={() => setIsContentModalOpen(false)} category={selectedContentCategory} items={selectedContentCategory ? appContent[selectedContentCategory] : []} />
            <ScrollToTopButton />
        </div>
    );
};

export default App;
