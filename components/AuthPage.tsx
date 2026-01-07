
import React, { useState } from 'react';
import { EyeIcon } from './icons/EyeIcon';
import { EyeSlashIcon } from './icons/EyeSlashIcon';
import { XIcon } from './icons/XIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';

interface AuthPageProps {
    onLoginSuccess: (role: 'admin' | 'user', userData?: { name: string; email: string }) => void;
    onCancel: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess, onCancel }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        // Simulação Admin
        if (email === 'admin@portal.com' && password === 'Mestre123!') {
            onLoginSuccess('admin', { name: 'Administrador', email });
            return;
        } 
        
        // Simulação Aluno
        if (email === 'aluno@portal.com' && password === 'Aluno123!') {
            onLoginSuccess('user', { name: 'Estudante', email });
            return;
        }

        setError('Credenciais inválidas. Verifique seu e-mail e senha.');
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center font-['Poppins']">
            {/* Background Fotográfico com Overlay Sépia/Escuro (Inspirado na imagem) */}
            <div className="absolute inset-0 bg-black">
                <img 
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
                    className="w-full h-full object-cover opacity-40 mix-blend-luminosity scale-110 blur-[2px]"
                    alt="Estudantes em grupo"
                />
                {/* Overlay amarelado/sépia similar ao da imagem do Senac */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a8a]/30 via-[#f59e0b]/20 to-black/80"></div>
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Container do Formulário Centralizado */}
            <div className="relative z-10 w-full max-w-sm px-6 text-center animate-fade-in">
                
                {/* Logo Superior */}
                <div className="flex flex-col items-center mb-8">
                    <div className="relative mb-2">
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
                             <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="#f59e0b" />
                        </svg>
                    </div>
                    <span className="text-white font-black text-2xl italic tracking-tighter uppercase drop-shadow-md">
                        Educa<span className="text-[#3b82f6]">Mais</span>
                    </span>
                </div>

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Área do Aluno</h1>
                    <div className="space-y-1 text-white/90 text-sm font-medium">
                        <p>Seja bem vindo.</p>
                        <p className="opacity-70">Faça o login para ter acesso à sua conta.</p>
                    </div>
                </div>

                {/* Formulário com Inputs Brancos Arredondados (Estilo Imagem) */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-200 text-[11px] font-bold rounded-lg animate-shake mb-4">
                            <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
                        </div>
                    )}

                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Informe seu e-mail *"
                            className="w-full h-14 px-5 rounded-lg bg-white border-none text-slate-900 text-sm font-semibold focus:ring-4 focus:ring-blue-500/30 outline-none placeholder:text-gray-400 transition-all shadow-xl"
                            required
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                            {email && (
                                <button type="button" onClick={() => setEmail('')} className="text-gray-300 hover:text-gray-500">
                                    <XIcon className="w-4 h-4" />
                                </button>
                            )}
                            <div className="w-[1px] h-4 bg-gray-200"></div>
                            <LockClosedIcon className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Senha *"
                            className="w-full h-14 px-5 rounded-lg bg-white border-none text-slate-900 text-sm font-semibold focus:ring-4 focus:ring-blue-500/30 outline-none placeholder:text-gray-400 transition-all shadow-xl"
                            required
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-300 hover:text-gray-500">
                                {showPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                            </button>
                            <div className="w-[1px] h-4 bg-gray-200"></div>
                            <LockClosedIcon className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full h-14 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-black uppercase tracking-[0.2em] text-xs rounded-lg shadow-2xl shadow-blue-900/40 active:scale-[0.98] transition-all mt-6"
                    >
                        ENTRAR
                    </button>
                </form>

                {/* Footer do Login */}
                <div className="mt-10 flex flex-col items-center gap-5">
                    <button className="text-white text-xs font-bold underline underline-offset-4 hover:text-amber-400 transition-colors drop-shadow-md">
                        Esqueceu o e-mail ou a senha?
                    </button>
                    <button 
                        onClick={onCancel}
                        className="mt-4 text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors"
                    >
                        <i className="fa-solid fa-chevron-left mr-2"></i> Voltar ao Portal
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
