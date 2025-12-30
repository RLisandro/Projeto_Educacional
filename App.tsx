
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
import { SearchIcon } from './components/icons/SearchIcon';
import type { Article, Subject, QuizCollection, ContentCollection, ContentCategory } from './types';
import { quizzes as initialQuizzes } from './data/quizData';
import { initialContent } from './data/contentData';

// Helper to load initial state from localStorage or fallback to default data
const loadState = <T,>(key: string, fallback: T): T => {
    if (typeof window === 'undefined') return fallback;
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
};

const App: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
    const [isSummaryToolModalOpen, setIsSummaryToolModalOpen] = useState(false);
    const [isTranslationModalOpen, setIsTranslationModalOpen] = useState(false);
    const [articleToSummarize, setArticleToSummarize] = useState<Article | null>(null);
    
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) return savedTheme;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });
    
    const [searchQuery, setSearchQuery] = useState('');

    // Persist Auth State
    const [isAdmin, setIsAdmin] = useState(() => {
        return localStorage.getItem('isAdmin') === 'true';
    });

    const [currentUser, setCurrentUser] = useState<{name: string, email: string} | null>(() => {
        const savedUser = localStorage.getItem('currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [showAuthPage, setShowAuthPage] = useState(false);
    const [authContext, setAuthContext] = useState<'student' | 'admin'>('student');
    const [showWelcomeToast, setShowWelcomeToast] = useState(false);
    
    // Maintenance Mode State
    const [isMaintenanceMode, setIsMaintenanceMode] = useState(() => {
        const savedMode = localStorage.getItem('maintenanceMode');
        return savedMode === 'true';
    });
    
    // State for quizzes and content with PERSISTENCE
    const [appQuizzes, setAppQuizzes] = useState<Record<string, QuizCollection>>(() => 
        loadState('appQuizzes', initialQuizzes)
    );
    
    const [appContent, setAppContent] = useState<ContentCollection>(() => 
        loadState('appContent', initialContent)
    );

    // Initial Articles Data with THEMATIC IMAGES
    const initialArticlesList: Article[] = [
        // HISTÓRIA
        {
            title: 'Guerra Fria: A Batalha Ideológica',
            summary: 'Entenda o confronto entre EUA e URSS que dividiu o mundo em dois blocos e moldou o século XX.',
            imageUrl: 'https://picsum.photos/seed/berlin-wall/400/200',
            category: 'HISTÓRIA',
        },
        {
            title: 'A Revolução Francesa e a Queda do Absolutismo',
            summary: 'Analise como a queda da Bastilha e os ideais de Liberdade, Igualdade e Fraternidade transformaram a política mundial.',
            imageUrl: 'https://picsum.photos/seed/versailles/400/200',
            category: 'HISTÓRIA',
        },
        {
            title: 'Brasil Império: Do Ipiranga à República',
            summary: 'Um panorama sobre o Primeiro e Segundo Reinado, a escravidão e os conflitos que marcaram o Brasil monárquico.',
            imageUrl: 'https://picsum.photos/seed/brazil-empire/400/200',
            category: 'HISTÓRIA',
        },
        {
            title: 'O Feudalismo na Idade Média',
            summary: 'Entenda a estrutura social, política e econômica baseada na posse de terras que dominou a Europa medieval.',
            imageUrl: 'https://picsum.photos/seed/medieval-castle/400/200',
            category: 'HISTÓRIA',
        },
        {
            title: 'A Revolução Industrial e suas Transformações',
            summary: 'Veja como a invenção da máquina a vapor mudou o modo de produção e a vida nas cidades europeias.',
            imageUrl: 'https://picsum.photos/seed/industrial-factory/400/200',
            category: 'HISTÓRIA',
        },
        {
            title: 'Egito Antigo: Faraós e Pirâmides',
            summary: 'Descubra os mistérios de uma das maiores civilizações da antiguidade, sua religião e arquitetura monumental.',
            imageUrl: 'https://picsum.photos/seed/egypt-pyramids/400/200',
            category: 'HISTÓRIA',
        },

        // GEOGRAFIA
        {
            title: 'Globalização: Conceitos e Consequências',
            summary: 'Explore como a interconexão mundial afeta a economia, a cultura e a sociedade contemporânea.',
            imageUrl: 'https://picsum.photos/seed/global-logistics/400/200',
            category: 'GEOGRAFIA',
        },
        {
            title: 'Biomas Brasileiros: Diversidade e Ameaças',
            summary: 'Conheça as características da Amazônia, Cerrado, Mata Atlântica e outros biomas, e os desafios para sua preservação.',
            imageUrl: 'https://picsum.photos/seed/amazon-forest/400/200',
            category: 'GEOGRAFIA',
        },
        {
            title: 'Tectônica de Placas e Deriva Continental',
            summary: 'Descubra como o movimento das placas tectônicas molda o relevo, causa terremotos e vulcões ao redor do globo.',
            imageUrl: 'https://picsum.photos/seed/volcano-earth/400/200',
            category: 'GEOGRAFIA',
        },
        {
            title: 'Urbanização e seus Desafios Modernos',
            summary: 'Entenda o crescimento das cidades, a formação de metrópoles e os problemas sociais e ambientais decorrentes.',
            imageUrl: 'https://picsum.photos/seed/modern-city/400/200',
            category: 'GEOGRAFIA',
        },
        {
            title: 'Climas do Mundo e Fatores Climáticos',
            summary: 'Explore os diferentes tipos de clima do planeta e os fatores que influenciam as temperaturas e as chuvas.',
            imageUrl: 'https://picsum.photos/seed/climate-weather/400/200',
            category: 'GEOGRAFIA',
        },
        {
            title: 'Geopolítica do Petróleo no Oriente Médio',
            summary: 'Uma análise sobre como os recursos energéticos influenciam conflitos e alianças internacionais.',
            imageUrl: 'https://picsum.photos/seed/oil-rig/400/200',
            category: 'GEOGRAFIA',
        },

        // FILOSOFIA
        {
            title: 'O Mito da Caverna de Platão',
            summary: 'Uma análise da alegoria que explora a diferença entre conhecimento e ilusão na filosofia clássica.',
            imageUrl: 'https://picsum.photos/seed/greek-philosophy/400/200',
            category: 'FILOSOFIA',
        },
        {
            title: 'O Contrato Social de Rousseau',
            summary: 'Analise a obra que discute a origem da sociedade e do Estado, e a soberania popular.',
            imageUrl: 'https://picsum.photos/seed/library-books/400/200',
            category: 'FILOSOFIA',
        },
        {
            title: 'Nietzsche e a Morte de Deus',
            summary: 'Uma introdução ao niilismo, a crítica à moral cristã e o conceito de Super-homem (Übermensch).',
            imageUrl: 'https://picsum.photos/seed/abstract-thought/400/200',
            category: 'FILOSOFIA',
        },
        {
            title: 'René Descartes e o Racionalismo',
            summary: 'Compreenda a dúvida metódica e a famosa frase "Penso, logo existo" que fundou a filosofia moderna.',
            imageUrl: 'https://picsum.photos/seed/mathematics-logic/400/200',
            category: 'FILOSOFIA',
        },
        {
            title: 'Estoicismo: A Arte de Viver',
            summary: 'Aprenda sobre a filosofia de Sêneca e Marco Aurélio e como buscar a tranquilidade em meio ao caos.',
            imageUrl: 'https://picsum.photos/seed/roman-statue/400/200',
            category: 'FILOSOFIA',
        },
        {
            title: 'Ética e Moral: Qual a Diferença?',
            summary: 'Entenda os conceitos fundamentais que guiam o comportamento humano e as escolhas em sociedade.',
            imageUrl: 'https://picsum.photos/seed/justice-scales/400/200',
            category: 'FILOSOFIA',
        },

        // SOCIOLOGIA
        {
            title: 'Os Três Porquinhos da Sociologia Clássica',
            summary: 'Conheça as ideias fundamentais de Karl Marx, Émile Durkheim e Max Weber, os pilares da sociologia.',
            imageUrl: 'https://picsum.photos/seed/sociology-study/400/200',
            category: 'SOCIOLOGIA',
        },
        {
            title: 'Zygmunt Bauman e a Modernidade Líquida',
            summary: 'Entenda como as relações humanas se tornaram fluidas, frágeis e temporárias na sociedade contemporânea.',
            imageUrl: 'https://picsum.photos/seed/liquid-abstract/400/200',
            category: 'SOCIOLOGIA',
        },
        {
            title: 'Indústria Cultural: Adorno e Horkheimer',
            summary: 'Uma crítica sobre como a cultura de massa transforma a arte em mercadoria e manipula a sociedade.',
            imageUrl: 'https://picsum.photos/seed/pop-culture/400/200',
            category: 'SOCIOLOGIA',
        },
        {
            title: 'Ação Social para Max Weber',
            summary: 'Entenda os quatro tipos de ação social que fundamentam a teoria sociológica weberiana.',
            imageUrl: 'https://picsum.photos/seed/people-interaction/400/200',
            category: 'SOCIOLOGIA',
        },
        {
            title: 'O Conceito de Fato Social em Durkheim',
            summary: 'Aprenda sobre a coerção e exterioridade que caracterizam os fatos sociais na visão de Durkheim.',
            imageUrl: 'https://picsum.photos/seed/society-crowd/400/200',
            category: 'SOCIOLOGIA',
        },
        {
            title: 'Desigualdade Social no Brasil',
            summary: 'Uma análise sociológica sobre a distribuição de renda, estratificação e os desafios para a justiça social no país.',
            imageUrl: 'https://picsum.photos/seed/urban-contrast/400/200',
            category: 'SOCIOLOGIA',
        }
    ];

    const [articles, setArticles] = useState<Article[]>(() => 
        loadState('articles', initialArticlesList)
    );
    
    const [isContentModalOpen, setIsContentModalOpen] = useState(false);
    const [selectedContentCategory, setSelectedContentCategory] = useState<ContentCategory | null>(null);


    const [currentPage, setCurrentPage] = useState(1);
    const mainContentRef = useRef<HTMLElement>(null);
    const ARTICLES_PER_PAGE = 6;

    const subjects: Subject[] = [
        { name: 'GEOGRAFIA' },
        { name: 'HISTÓRIA' },
        { name: 'SOCIOLOGIA' },
        { name: 'FILOSOFIA' },
    ];
    
    // Initialize state from URL, falling back to the first subject
    const [selectedSubject, setSelectedSubject] = useState<string>(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const subjectFromUrl = urlParams.get('materia')?.toUpperCase();
        const isValidSubject = subjects.some(s => s.name === subjectFromUrl);
        return isValidSubject ? subjectFromUrl! : subjects[0].name;
    });


    // --- EFFECTS FOR PERSISTENCE ---
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('maintenanceMode', String(isMaintenanceMode));
    }, [isMaintenanceMode]);

    useEffect(() => {
        localStorage.setItem('articles', JSON.stringify(articles));
    }, [articles]);

    useEffect(() => {
        localStorage.setItem('appQuizzes', JSON.stringify(appQuizzes));
    }, [appQuizzes]);

    useEffect(() => {
        localStorage.setItem('appContent', JSON.stringify(appContent));
    }, [appContent]);

    // Handle Auth Persistence
    useEffect(() => {
        localStorage.setItem('isAdmin', String(isAdmin));
    }, [isAdmin]);

    useEffect(() => {
        if (currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [currentUser]);


    // Effect for handling browser back/forward navigation
    useEffect(() => {
        const handlePopState = () => {
            const urlParams = new URLSearchParams(window.location.search);
            const subjectFromUrl = urlParams.get('materia')?.toUpperCase();
            const isValidSubject = subjects.some(s => s.name === subjectFromUrl);
            setSelectedSubject(isValidSubject ? subjectFromUrl! : subjects[0].name);
        };

        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, [subjects]);
    
    // Reset current page to 1 whenever the subject changes or search query updates
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedSubject, searchQuery]);
    
    // Auto-scroll to articles section when searching to improve UX
    useEffect(() => {
        if (searchQuery.trim().length > 0) {
             const section = document.getElementById('articles-section');
             if (section) {
                 setTimeout(() => {
                     section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                 }, 100);
             }
        }
    }, [searchQuery]);

    const handleSubjectSelect = (subjectName: string) => {
        setSearchQuery(''); // Clear search when selecting a subject
        if (subjectName !== selectedSubject) {
            setSelectedSubject(subjectName);
            const url = new URL(window.location.href);
            url.searchParams.set('materia', subjectName.toLowerCase());
            window.history.pushState({ subject: subjectName }, '', url);
        }
    };
    
    const handleNavLinkClick = (category: ContentCategory) => {
        setSelectedContentCategory(category);
        setIsContentModalOpen(true);
    };


    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleLoginSuccess = (role: 'admin' | 'user', userData?: { name: string; email: string }) => {
        if (role === 'admin') {
            setIsAdmin(true);
            setCurrentUser(userData || { name: 'Administrador', email: 'admin@portal.com' });
        } else {
            const user = userData || { name: 'Aluno Teste', email: 'aluno@portal.com' };
            setCurrentUser(user);
            setShowWelcomeToast(true);
        }
        setShowAuthPage(false);
    };

    const handleLogout = () => {
        setIsAdmin(false);
        setCurrentUser(null);
        setAuthContext('student');
    };
    
    const handleRequestSummary = (article: Article) => {
        setArticleToSummarize(article);
        setIsSummaryModalOpen(true);
    };

    const featuredArticle: Article = {
        title: 'As Grandes Navegações e a Expansão Marítima Europeia',
        summary: 'Descubra como a busca por novas rotas comerciais transformou o mapa do mundo e o curso da história.',
        imageUrl: 'https://picsum.photos/seed/caravel-navigation/800/400',
        category: 'HISTÓRIA',
    };

    
    const mostRead = [
        { title: 'O que foi o Iluminismo?', category: 'FILOSOFIA' },
        { title: 'Conceitos Fundamentais de Karl Marx', category: 'SOCIOLOGIA' },
        { title: 'Tipos de Clima no Brasil', category: 'GEOGRAFIA' },
        { title: 'A Queda do Império Romano', category: 'HISTÓRIA' },
        { title: 'Crise dos Mísseis de Cuba Explicada', category: 'HISTÓRIA' },
        { title: 'Aquecimento Global: Causas e Efeitos', category: 'GEOGRAFIA' },
        { title: 'A Dialética em Hegel', category: 'FILOSOFIA' },
        { title: 'O que é Fato Social para Durkheim?', category: 'SOCIOLOGIA' },
    ];
    
    const filteredArticles = useMemo(() => {
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            return articles.filter(article => 
                article.title.toLowerCase().includes(query) || 
                article.summary.toLowerCase().includes(query) ||
                (article.category && article.category.toLowerCase().includes(query))
            );
        }
        return articles.filter(article => article.category === selectedSubject);
    }, [articles, searchQuery, selectedSubject]);

    const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
    const currentArticles = filteredArticles.slice(
        (currentPage - 1) * ARTICLES_PER_PAGE,
        currentPage * ARTICLES_PER_PAGE
    );

    const handlePageChange = (page: number) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
            mainContentRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    };


    if (isAdmin) {
        return <AdminDashboard 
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
                />;
    }

    if (showAuthPage) {
        return <AuthPage 
            context={authContext}
            onLoginSuccess={handleLoginSuccess} 
            onCancel={() => setShowAuthPage(false)} 
        />;
    }

    if (isMaintenanceMode) {
        return <MaintenancePage onAdminLoginClick={() => { setAuthContext('admin'); setShowAuthPage(true); }} />;
    }

    return (
        <div className="flex flex-col min-h-screen text-gray-800 dark:text-gray-200">
            {showWelcomeToast && currentUser && (
                <WelcomeToast 
                    userName={currentUser.name} 
                    onClose={() => setShowWelcomeToast(false)} 
                />
            )}

            <Header 
                theme={theme} 
                toggleTheme={toggleTheme} 
                onNavLinkClick={handleNavLinkClick} 
                onTranslateClick={() => setIsTranslationModalOpen(true)}
                onLoginClick={() => { setAuthContext('student'); setShowAuthPage(true); }}
                currentUser={currentUser}
                onLogout={handleLogout}
                searchQuery={searchQuery}
                onSearch={setSearchQuery}
            />
            
            <Navbar 
                subjects={subjects} 
                selectedSubject={selectedSubject}
                onSubjectSelect={handleSubjectSelect}
                onNavLinkClick={handleNavLinkClick}
            />

            <main ref={mainContentRef} className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
                <div className="lg:col-span-2 space-y-8">
                    {/* Barra de Busca Central - Apenas visível em mobile ou quando não há busca ativa para dar foco */}
                    <div className="mb-6 lg:hidden">
                        <div className="relative max-w-3xl mx-auto transform transition-all hover:scale-[1.01]">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                <SearchIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                            </span>
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Pesquise por matérias, tópicos ou palavras-chave..."
                                className="w-full pl-11 pr-4 py-3.5 text-base text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-full shadow-sm hover:shadow-md focus:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-100 dark:focus:ring-blue-900/30 focus:border-blue-400 dark:focus:border-orange-400 focus:bg-gradient-to-r focus:from-blue-50/50 focus:to-transparent dark:focus:from-slate-700 dark:focus:to-slate-800 transition-all duration-300 placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                aria-label="Buscar"
                            />
                        </div>
                    </div>

                    {/* HIDE INTRO COMPONENTS DURING SEARCH FOR BETTER FOCUS */}
                    {!searchQuery.trim() && (
                        <>
                            <SubjectExplainer 
                                selectedSubject={selectedSubject} 
                                subjects={subjects}
                                onSubjectSelect={handleSubjectSelect}
                            />
                            
                            <AIToolsCard 
                                onChatbotClick={() => setIsModalOpen(true)}
                                onSummaryClick={() => setIsSummaryToolModalOpen(true)}
                                onTranslateClick={() => setIsTranslationModalOpen(true)}
                            />

                            <FeaturedArticle 
                                article={featuredArticle} 
                                onRequestSummary={handleRequestSummary} 
                            />
                        </>
                    )}

                    <div id="articles-section">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-200 dark:border-gray-700 pb-3">
                             <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                                {searchQuery ? 'Resultados da Busca' : 'Artigos Recentes'}
                             </h2>
                             {searchQuery && (
                                <span className="text-sm bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                                    {filteredArticles.length} encontrados
                                </span>
                             )}
                        </div>

                        {currentArticles.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {currentArticles.map((article, index) => (
                                    <ArticleCard 
                                        key={index} 
                                        article={article} 
                                        onRequestSummary={handleRequestSummary} 
                                    />
                                ))}
                            </div>
                        ) : (
                             <div className="text-center py-10">
                                <p className="text-gray-500 dark:text-gray-400 text-lg">Nenhum artigo encontrado para sua busca.</p>
                                <button onClick={() => setSearchQuery('')} className="mt-4 text-blue-600 hover:underline">Limpar busca</button>
                            </div>
                        )}
                        
                        <Pagination 
                            currentPage={currentPage} 
                            totalPages={totalPages} 
                            onPageChange={handlePageChange} 
                        />
                    </div>
                    
                    {!searchQuery.trim() && (
                        <Quiz 
                            quizzes={appQuizzes}
                            selectedSubject={selectedSubject}
                            subjects={subjects}
                            onSubjectSelect={handleSubjectSelect}
                        />
                    )}

                    <FAQSection />

                </div>

                <div className="lg:col-span-1">
                    <Sidebar 
                        mostRead={mostRead} 
                        selectedSubject={selectedSubject}
                        subjects={subjects}
                        onSubjectSelect={handleSubjectSelect}
                    />
                </div>
            </main>

            <Footer onAdminClick={() => { setAuthContext('admin'); setShowAuthPage(true); }} />

            <ChatbotModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                subjects={subjects}
            />

            <SummaryModal 
                isOpen={isSummaryModalOpen} 
                onClose={() => setIsSummaryModalOpen(false)} 
                article={articleToSummarize} 
            />
            
            <SummaryToolModal
                isOpen={isSummaryToolModalOpen}
                onClose={() => setIsSummaryToolModalOpen(false)}
            />

            <TranslationModal 
                isOpen={isTranslationModalOpen} 
                onClose={() => setIsTranslationModalOpen(false)} 
            />
            
            <ContentModal 
                isOpen={isContentModalOpen}
                onClose={() => setIsContentModalOpen(false)}
                category={selectedContentCategory}
                items={selectedContentCategory ? appContent[selectedContentCategory] : []}
            />
            
            <ScrollToTopButton />
        </div>
    );
};

export default App;
