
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
    const [isTipsOpen, setIsTipsOpen] = useState(true);

    const validateEmail = (currentEmail: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!currentEmail.trim() || !emailRegex.test(currentEmail)) {
            setEmailError('E-mail inválido');
            return false;
        }
        setEmailError('');
        return true;
    };

    const handleSubscription = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateEmail(email)) {
            setIsSubscribed(true);
            setEmail('');
        }
    };

    const tipsBySubject: Record<string, { icon: string, text: string }[]> = {
        'HISTÓRIA': [
            { icon: "fa-solid fa-timeline", text: "Conecte eventos através de linhas do tempo." },
            { icon: "fa-solid fa-scroll", text: "Analise fontes primárias para maior contexto." },
        ],
        'GEOGRAFIA': [
            { icon: "fa-solid fa-earth-americas", text: "Relacione dados geopolíticos com economia." },
            { icon: "fa-solid fa-chart-line", text: "Analise gráficos populacionais e fluxos." },
        ],
        'SOCIOLOGIA': [
            { icon: "fa-solid fa-newspaper", text: "Aplique conceitos a fatos contemporâneos." },
            { icon: "fa-solid fa-users", text: "Observe dinâmicas sociais institucionais." },
        ],
        'FILOSOFIA': [
            { icon: "fa-solid fa-brain", text: "Crie mapas conceituais de pensamento." },
            { icon: "fa-solid fa-comments", text: "Pratique a argumentação e lógica dialética." },
        ],
        'ENSINO RELIGIOSO': [
            { icon: "fa-solid fa-handshake", text: "Estude o fenômeno religioso com foco na alteridade." },
            { icon: "fa-solid fa-scale-balanced", text: "Relacione ética religiosa com direitos humanos." },
        ]
    };

    const currentTips = tipsBySubject[selectedSubject] || [];
    const filteredMostRead = mostRead.filter(item => item.category === selectedSubject);

    return (
        <aside className="space-y-6">
            {/* Destaques */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-2 mb-5 border-b border-slate-50 dark:border-slate-800 pb-3">
                    <div className="w-1.5 h-4 bg-amber-500 rounded-full"></div>
                    <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Destaques</h3>
                </div>
                
                {filteredMostRead.length > 0 ? (
                    <ul className="space-y-4">
                        {filteredMostRead.map((item, index) => (
                             <li key={index} className="flex items-start group cursor-pointer">
                                <span className="text-slate-300 dark:text-slate-700 font-bold mr-3 text-xs">{String(index + 1).padStart(2, '0')}</span>
                                <a href="#" className="text-xs font-semibold text-slate-600 dark:text-slate-300 group-hover:text-blue-900 dark:group-hover:text-amber-400 transition-colors leading-relaxed">
                                    {item.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-[10px] text-center text-slate-400 italic py-4">Nenhum registro encontrado.</p>
                )}
            </div>

            {/* Guia de Estudo */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <button
                    onClick={() => setIsTipsOpen(!isTipsOpen)}
                    className="w-full flex justify-between items-center"
                >
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-4 bg-blue-900 dark:bg-blue-600 rounded-full"></div>
                        <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Guia de Estudo</h3>
                    </div>
                    <i className={`fa-solid fa-chevron-down text-slate-300 text-xs transition-transform duration-300 ${isTipsOpen ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${isTipsOpen ? 'max-h-60 mt-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                   <ul className="space-y-4">
                       {currentTips.map((tip, index) => (
                           <li key={index} className="flex items-start text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                <i className={`${tip.icon} mr-3 mt-0.5 text-amber-500 w-4`}></i>
                                <span>{tip.text}</span>
                           </li>
                       ))}
                   </ul>
                </div>
            </div>

            {/* Newsletter */}
            <div className="bg-blue-900 dark:bg-slate-800 p-7 rounded-2xl shadow-xl sticky top-24 transition-all overflow-hidden relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                {!isSubscribed ? (
                    <>
                        <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-white">Informativo</h3>
                        <p className="text-[11px] mt-3 mb-5 text-blue-200 dark:text-slate-400 leading-relaxed">
                            Receba boletins semanais com novos materiais e atualizações acadêmicas.
                        </p>
                        <form onSubmit={handleSubscription} noValidate className="space-y-3">
                            <input 
                                type="email" 
                                placeholder="E-mail profissional" 
                                className={`w-full p-3 rounded-xl text-xs bg-white/10 dark:bg-slate-900/50 text-white placeholder:text-blue-300 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all ${
                                    emailError ? 'border border-red-500' : 'border border-white/20'
                                }`}
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                            />
                            <button type="submit" className="w-full bg-amber-500 text-blue-950 py-3 rounded-xl font-bold text-[10px] tracking-widest uppercase hover:bg-white transition-colors">
                                Inscrever-se
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="text-center py-4 animate-fade-in text-white">
                        <i className="fa-solid fa-envelope-circle-check text-3xl text-amber-500 mb-3"></i>
                        <h3 className="font-bold text-xs uppercase tracking-widest">Sucesso!</h3>
                        <p className="text-[10px] mt-2 text-blue-200">Enviamos as instruções para o seu e-mail.</p>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default Sidebar;
