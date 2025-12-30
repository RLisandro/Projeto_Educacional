
import React, { useState, useEffect } from 'react';
import type { Subject } from '../types';

interface SidebarProps {
    mostRead: { title: string, category: string }[];
    selectedSubject: string;
    subjects: Subject[];
    onSubjectSelect: (subjectName: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mostRead, selectedSubject, subjects, onSubjectSelect }) => {
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isFeedbackSubmitted, setIsFeedbackSubmitted] = useState(false);

    const [selectedRating, setSelectedRating] = useState<string | null>(null);
    const [feedbackComment, setFeedbackComment] = useState('');
    const [isTipsOpen, setIsTipsOpen] = useState(true);

    // Estado local para a navegação das Dicas de Estudo
    const [tipsSubject, setTipsSubject] = useState(selectedSubject);

    // Sincroniza o assunto das dicas quando o assunto global muda, mas permite troca independente depois
    useEffect(() => {
        setTipsSubject(selectedSubject);
    }, [selectedSubject]);

    // Function to validate email format
    const validateEmail = (currentEmail: string): boolean => {
        if (!currentEmail.trim()) {
            setEmailError('Por favor, insira seu e-mail.');
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(currentEmail)) {
            setEmailError('O formato do e-mail parece inválido.');
            return false;
        }
        setEmailError('');
        return true;
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (emailError) {
            setEmailError('');
        }
    };

    const handleSubscription = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateEmail(email)) {
            setIsSubscribed(true);
            setEmail('');
            setSelectedRating(null); // Reset rating for new feedback
            setFeedbackComment(''); // Reset comment for new feedback
            setIsFeedbackSubmitted(false); // Ensure feedback form is shown
        }
    };
    
    const handleSubmitFeedback = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, send selectedRating and feedbackComment to a backend
        console.log("Feedback submitted:", { rating: selectedRating, comment: feedbackComment });
        setIsFeedbackSubmitted(true);
        setTimeout(() => {
            // Optional: reset all after a few seconds to allow re-subscription/feedback
            // setIsSubscribed(false); 
            // setIsFeedbackSubmitted(false);
        }, 5000); 
    }

    const tipsBySubject: Record<string, { icon: string, text: string }[]> = {
        'HISTÓRIA': [
            { icon: "fa-solid fa-timeline", text: "Crie linhas do tempo para conectar eventos, períodos e personagens históricos importantes." },
            { icon: "fa-solid fa-scroll", text: "Leia fontes primárias, como cartas e documentos da época, para obter uma perspectiva autêntica." },
            { icon: "fa-solid fa-film", text: "Assista a filmes e documentários históricos para visualizar os acontecimentos e a cultura do período." },
            { icon: "fa-solid fa-landmark", text: "Entenda o contexto social e político de cada período para compreender as motivações por trás dos eventos." },
        ],
        'GEOGRAFIA': [
            { icon: "fa-solid fa-map-location-dot", text: "Analise mapas temáticos (políticos, físicos, climáticos) para entender a distribuição de fenômenos." },
            { icon: "fa-solid fa-mountain-sun", text: "Relacione fenômenos climáticos com as formas de relevo e a hidrografia de uma região." },
            { icon: "fa-solid fa-earth-americas", text: "Estude os blocos econômicos (como MERCOSUL e União Europeia) e suas influências globais." },
            { icon: "fa-solid fa-city", text: "Observe a urbanização e as questões sociais nas cidades para entender a geografia humana na prática." },
        ],
        'SOCIOLOGIA': [
            { icon: "fa-solid fa-newspaper", text: "Conecte notícias e debates atuais com os conceitos sociológicos clássicos e contemporâneos." },
            { icon: "fa-solid fa-users-viewfinder", text: "Observe a dinâmica de diferentes grupos sociais no seu dia a dia para entender as teorias na prática." },
            { icon: "fa-solid fa-book-open-reader", text: "Compare as teorias de Marx, Durkheim e Weber sobre um mesmo tema, como o trabalho ou o Estado." },
            { icon: "fa-solid fa-key", text: "Crie um glossário com os principais conceitos (ex: anomia, mais-valia) para fixar o vocabulário." },
        ],
        'FILOSOFIA': [
            { icon: "fa-solid fa-brain", text: "Crie mapas mentais para organizar as ideias complexas e as correntes de pensamento dos filósofos." },
            { icon: "fa-solid fa-comments", text: "Debata os conceitos filosóficos com colegas para aprofundar seu entendimento e explorar diferentes pontos de vista." },
            { icon: "fa-solid fa-question-circle", text: "Aplique os grandes questionamentos filosóficos (O que é a verdade? O que é a justiça?) a situações do seu cotidiano." },
            { icon: "fa-solid fa-book", text: "Leia trechos das obras originais dos filósofos para captar a essência de seus pensamentos." },
        ]
    };

    // Usa o estado local 'tipsSubject' para filtrar as dicas, permitindo navegação independente
    const currentTips = tipsBySubject[tipsSubject] || [];
    const filteredMostRead = mostRead.filter(item => item.category === selectedSubject);

    return (
        <aside className="space-y-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
                <h3 className="font-bold text-xl mb-4 text-blue-900 dark:text-blue-200 border-b-2 border-blue-200 dark:border-blue-800 pb-2">Mais Lidas</h3>
                
                <div className="flex flex-wrap gap-2 my-4">
                    {subjects.map(subject => (
                        <button
                            key={subject.name}
                            onClick={() => onSubjectSelect(subject.name)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                                selectedSubject === subject.name
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'bg-blue-50 dark:bg-slate-700 text-blue-800 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-slate-600'
                            }`}
                        >
                            {subject.name}
                        </button>
                    ))}
                </div>

                {filteredMostRead.length > 0 ? (
                    <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                        {filteredMostRead.map((item, index) => (
                             <li key={index} className="flex items-start group">
                                <span className="text-blue-700 dark:text-orange-400 font-bold mr-3 text-lg">{index + 1}.</span>
                                <a href="#" className="group-hover:text-blue-800 dark:group-hover:text-orange-300 group-hover:underline transition-colors">{item.title}</a>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-center text-gray-500 dark:text-gray-400 py-4">Nenhum artigo popular encontrado para esta matéria.</p>
                )}
            </div>

             <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
                <button
                    onClick={() => setIsTipsOpen(!isTipsOpen)}
                    className="w-full flex justify-between items-center"
                    aria-expanded={isTipsOpen}
                    aria-controls="tips-content"
                >
                    <h3 id="tips-heading" className="font-bold text-xl text-blue-900 dark:text-blue-200">
                        Dicas de Estudo
                    </h3>
                    <i className={`fa-solid fa-chevron-down text-blue-700 dark:text-blue-300 transition-transform duration-300 ${isTipsOpen ? 'rotate-180' : ''}`}></i>
                </button>
                <div
                    id="tips-content"
                    className={`grid transition-all duration-500 ease-in-out ${isTipsOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}
                >
                    <div className="overflow-hidden">
                        {/* Navegação específica para Dicas de Estudo */}
                        <div className="flex flex-wrap gap-2 mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
                             {subjects.map(subject => (
                                <button
                                    key={subject.name}
                                    onClick={() => setTipsSubject(subject.name)}
                                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors mb-2 ${
                                        tipsSubject === subject.name
                                            ? 'bg-blue-600 text-white shadow-sm'
                                            : 'bg-blue-50 dark:bg-slate-700 text-blue-800 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-slate-600'
                                    }`}
                                >
                                    {subject.name}
                                </button>
                            ))}
                        </div>

                       {currentTips.length > 0 ? (
                            <ul className="space-y-3">
                               {currentTips.map((tip, index) => (
                                   <li key={index} className="flex items-start text-gray-700 dark:text-gray-300 animate-fade-in">
                                        <i className={`${tip.icon} mr-3 mt-1 text-blue-500 dark:text-orange-400 w-5 text-center flex-shrink-0`}></i>
                                        <span>{tip.text}</span>
                                   </li>
                               ))}
                            </ul>
                       ) : (
                            <p className="text-gray-600 dark:text-gray-400">Nenhuma dica disponível para esta matéria.</p>
                       )}
                    </div>
                </div>
            </div>

            <div className="bg-orange-400 dark:bg-orange-500/90 p-6 rounded-lg shadow-md sticky top-24 transition-colors duration-300">
                {!isSubscribed ? (
                    <>
                        <h3 className="font-bold text-xl text-white dark:text-gray-900">Newsletter</h3>
                        <p className="text-sm mb-4 text-orange-100 dark:text-orange-900">Receba conteúdos educativos no seu e-mail.</p>
                        <form onSubmit={handleSubscription} noValidate>
                            <div>
                                <input 
                                    type="email" 
                                    placeholder="Seu e-mail" 
                                    className={`w-full p-2 rounded text-sm bg-white/80 text-gray-800 dark:text-gray-900 placeholder:text-gray-600 dark:placeholder:text-gray-700 focus:outline-none focus:ring-2 transition-colors ${
                                        emailError 
                                        ? 'border-2 border-red-700 ring-red-300' 
                                        : 'border-2 border-transparent focus:ring-gray-800'
                                    }`}
                                    value={email}
                                    onChange={handleEmailChange}
                                    onBlur={(e) => validateEmail(e.target.value)}
                                    required
                                    aria-invalid={!!emailError}
                                    aria-describedby="email-error"
                                />
                                {emailError && (
                                    <p id="email-error" className="text-xs text-red-900 dark:text-gray-900 font-semibold mt-1">
                                        {emailError}
                                    </p>
                                )}
                            </div>
                            <button type="submit" className="w-full mt-2 bg-black text-white py-2 rounded font-bold hover:bg-gray-800 dark:hover:bg-gray-900 transition-colors">ASSINAR</button>
                        </form>
                    </>
                ) : !isFeedbackSubmitted ? (
                    <div className="text-center text-gray-800 dark:text-gray-900 animate-fade-in">
                        <i className="fas fa-check-circle text-3xl text-green-800 mb-2"></i>
                        <h3 className="font-bold text-lg">Inscrição Confirmada!</h3>
                        <p className="text-base mt-2 mb-4 font-semibold">Sua opinião é muito importante! Por favor, avalie sua experiência geral com o portal:</p> {/* Updated text */}
                        <form onSubmit={handleSubmitFeedback} className="space-y-4">
                            <div className="bg-orange-100/50 dark:bg-orange-900/40 p-3 rounded-md mb-4 border border-orange-200 dark:border-orange-800"> {/* Added visual highlight */}
                                <div className="flex flex-wrap justify-center gap-2 mb-4">
                                    {['Muito Satisfeito', 'Satisfeito', 'Neutro', 'Insatisfeito', 'Muito Insatisfeito'].map(rating => (
                                        <label key={rating} className="inline-flex items-center cursor-pointer">
                                            <input
                                                type="radio"
                                                name="satisfaction"
                                                value={rating}
                                                checked={selectedRating === rating}
                                                onChange={() => setSelectedRating(rating)}
                                                className="form-radio h-4 w-4 text-blue-600 focus:ring-blue-500"
                                                aria-label={rating}
                                            />
                                            <span className="ml-2 text-sm font-medium">{rating}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label htmlFor="feedbackComment" className="sr-only">Comentário opcional</label>
                                <textarea
                                    id="feedbackComment"
                                    value={feedbackComment}
                                    onChange={(e) => setFeedbackComment(e.target.value)}
                                    placeholder="Comentários, sugestões ou elogios (opcional)"
                                    rows={3}
                                    className="w-full p-2 text-sm bg-white/80 text-gray-800 dark:text-gray-900 placeholder:text-gray-600 dark:placeholder:text-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    aria-label="Comentários, sugestões ou elogios"
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={!selectedRating}
                                className="w-full bg-black text-white py-2 rounded font-bold hover:bg-gray-800 dark:hover:bg-gray-900 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                Enviar Feedback
                            </button>
                        </form>
                    </div>
                ) : (
                     <div className="text-center text-gray-800 dark:text-gray-900 animate-fade-in">
                        <i className="fas fa-heart text-3xl text-pink-700 mb-2"></i>
                        <h3 className="font-bold text-lg">Obrigado pelo feedback!</h3>
                        <p className="text-sm mt-2">Sua opinião nos ajuda a melhorar.</p>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
