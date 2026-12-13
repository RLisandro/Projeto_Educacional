
import React, { useState } from 'react';
import { EyeIcon } from './icons/EyeIcon';
import { EyeSlashIcon } from './icons/EyeSlashIcon';
import { XIcon } from './icons/XIcon';
import { LockClosedIcon } from './icons/LockClosedIcon';

interface AuthPageProps {
    onLoginSuccess: (role: 'professor' | 'aluno', userData?: { name: string; email: string; avatar?: string }) => void;
    onCancel: () => void;
    initialRole?: 'professor' | 'aluno';
}

const AVATAR_OPTIONS = [
    'https://api.dicebear.com/9.x/thumbs/svg?seed=Coruja&backgroundColor=dfece5',
    'https://api.dicebear.com/9.x/thumbs/svg?seed=Livro&backgroundColor=f5e7e0',
    'https://api.dicebear.com/9.x/thumbs/svg?seed=Estrela&backgroundColor=f5eedc',
    'https://api.dicebear.com/9.x/thumbs/svg?seed=Sol&backgroundColor=e7e5e4',
    'https://api.dicebear.com/9.x/thumbs/svg?seed=Folha&backgroundColor=c0d9cb',
    'https://api.dicebear.com/9.x/thumbs/svg?seed=Terra&backgroundColor=ead0c3',
];

interface RegisteredUser {
    name: string;
    email: string;
    password: string;
    role: 'professor' | 'aluno';
    avatar?: string;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess, onCancel, initialRole = 'aluno' }) => {
    const [activeRole, setActiveRole] = useState<'aluno' | 'professor'>(initialRole);
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_OPTIONS[0]);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (mode === 'register') {
            if (!name.trim()) {
                setError('Informe seu nome completo.');
                return;
            }
            if (password.length < 6) {
                setError('A senha deve ter pelo menos 6 caracteres.');
                return;
            }
            if (password !== confirmPassword) {
                setError('As senhas não coincidem.');
                return;
            }

            const savedRaw = localStorage.getItem('registeredUsers');
            const users: RegisteredUser[] = savedRaw ? JSON.parse(savedRaw) : [];
            if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
                setError('Este e-mail já está cadastrado.');
                return;
            }

            const newUser: RegisteredUser = {
                name: name.trim(),
                email: email.trim(),
                password,
                role: activeRole,
                avatar: selectedAvatar,
            };
            localStorage.setItem('registeredUsers', JSON.stringify([...users, newUser]));
            onLoginSuccess(activeRole, { name: newUser.name, email: newUser.email, avatar: newUser.avatar });
            return;
        }
        
        // Simulação Professor
        if (email === 'professor@portal.com' && password === 'Prof123!') {
            onLoginSuccess('professor', { name: 'Professor(a)', email });
            return;
        } 
        
        // Simulação Aluno
        if (email === 'aluno@portal.com' && password === 'Aluno123!') {
            onLoginSuccess('aluno', { name: 'Estudante', email });
            return;
        }

        // Usuários cadastrados localmente
        const savedRaw = localStorage.getItem('registeredUsers');
        const users: RegisteredUser[] = savedRaw ? JSON.parse(savedRaw) : [];
        const found = users.find(
            u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );
        if (found) {
            onLoginSuccess(found.role, { name: found.name, email: found.email, avatar: found.avatar });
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
                <div className="absolute inset-0 bg-gradient-to-b from-[#064e3b]/30 via-[#78716c]/20 to-black/80"></div>
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            {/* Container do Formulário Centralizado */}
            <div className="relative z-10 w-full max-w-sm px-6 text-center animate-fade-in">
                
                {/* Logo Superior */}
                <div className="flex flex-col items-center mb-8">
                    <div className="relative mb-2">
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-2xl">
                             <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="#78716c" />
                        </svg>
                    </div>
                    <span className="text-white font-black text-2xl italic tracking-tighter uppercase drop-shadow-md">
                        Educação é o <span className="text-[#059669]">Futuro</span>
                    </span>
                </div>

                <div className="mb-6">
                    <div className="inline-flex rounded-xl bg-white/10 p-1 backdrop-blur-md mb-4 border border-white/15">
                        <button
                            type="button"
                            onClick={() => { setActiveRole('aluno'); setError(''); }}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                activeRole === 'aluno'
                                    ? 'bg-white text-neutral-900 shadow'
                                    : 'text-white/80 hover:text-white'
                            }`}
                        >
                            Aluno
                        </button>
                        <button
                            type="button"
                            onClick={() => { setActiveRole('professor'); setError(''); }}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                                activeRole === 'professor'
                                    ? 'bg-stone-300 text-neutral-900 shadow'
                                    : 'text-white/80 hover:text-white'
                            }`}
                        >
                            Professor
                        </button>
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
                        {mode === 'register'
                            ? activeRole === 'professor' ? 'Cadastro de Professor' : 'Cadastro de Aluno'
                            : activeRole === 'professor' ? 'Área do Professor' : 'Área do Aluno'}
                    </h1>
                    <div className="space-y-1 text-white/90 text-sm font-medium">
                        <p>{mode === 'register' ? 'Crie sua conta gratuita.' : 'Seja bem vindo.'}</p>
                        <p className="opacity-70">
                            {mode === 'register'
                                ? activeRole === 'professor'
                                    ? 'Preencha os dados para acessar os recursos docentes.'
                                    : 'Preencha os dados para começar a estudar.'
                                : activeRole === 'professor'
                                    ? 'Acesse os recursos do aluno e ferramentas exclusivas docentes.'
                                    : 'Faça o login para ter acesso à sua conta.'}
                        </p>
                    </div>
                </div>

                {/* Formulário com Inputs Brancos Arredondados (Estilo Imagem) */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <div className="p-3 bg-red-500/20 border border-red-500/50 text-red-200 text-[11px] font-bold rounded-lg animate-shake mb-4">
                            <i className="fa-solid fa-circle-exclamation mr-2"></i> {error}
                        </div>
                    )}

                    {mode === 'register' && (
                        <>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Nome completo *"
                                    className="w-full h-14 px-5 rounded-lg bg-white border-none text-neutral-900 text-sm font-semibold focus:ring-4 focus:ring-petroleo-500/30 outline-none placeholder:text-gray-400 transition-all shadow-xl"
                                    required
                                />
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/15 text-left">
                                <p className="text-[11px] font-bold text-white/90 uppercase tracking-wider mb-2">Escolha seu avatar</p>
                                <div className="grid grid-cols-6 gap-2">
                                    {AVATAR_OPTIONS.map((avatarUrl, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setSelectedAvatar(avatarUrl)}
                                            className={`rounded-full p-0.5 transition-all ${
                                                selectedAvatar === avatarUrl
                                                    ? 'ring-2 ring-white scale-110 bg-white/30'
                                                    : 'opacity-70 hover:opacity-100'
                                            }`}
                                        >
                                            <img src={avatarUrl} alt={`Avatar ${idx + 1}`} className="w-9 h-9 rounded-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    <div className="relative">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Informe seu e-mail *"
                            className="w-full h-14 px-5 rounded-lg bg-white border-none text-neutral-900 text-sm font-semibold focus:ring-4 focus:ring-petroleo-500/30 outline-none placeholder:text-gray-400 transition-all shadow-xl"
                            required
                        />
                        <div className="absolute right-4 top-1/2 -tranneutral-y-1/2 flex items-center gap-3">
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
                            className="w-full h-14 px-5 rounded-lg bg-white border-none text-neutral-900 text-sm font-semibold focus:ring-4 focus:ring-petroleo-500/30 outline-none placeholder:text-gray-400 transition-all shadow-xl"
                            required
                        />
                        <div className="absolute right-4 top-1/2 -tranneutral-y-1/2 flex items-center gap-3">
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-gray-300 hover:text-gray-500">
                                {showPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                            </button>
                            <div className="w-[1px] h-4 bg-gray-200"></div>
                            <LockClosedIcon className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>

                    {mode === 'register' && (
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirmar senha *"
                                className="w-full h-14 px-5 rounded-lg bg-white border-none text-neutral-900 text-sm font-semibold focus:ring-4 focus:ring-petroleo-500/30 outline-none placeholder:text-gray-400 transition-all shadow-xl"
                                required
                            />
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="w-full h-14 bg-[#059669] hover:bg-[#047857] text-white font-black uppercase tracking-[0.2em] text-xs rounded-lg shadow-2xl shadow-petroleo-900/40 active:scale-[0.98] transition-all mt-6"
                    >
                        {mode === 'register' ? 'CADASTRAR' : 'ENTRAR'}
                    </button>
                </form>

                {/* Footer do Login */}
                <div className="mt-8 flex flex-col items-center gap-4">
                    <button
                        type="button"
                        onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
                        className="text-amber-300 text-xs font-bold underline underline-offset-4 hover:text-amber-200 transition-colors drop-shadow-md"
                    >
                        {mode === 'login' ? 'Não tem conta? Cadastre-se aqui' : 'Já tem conta? Faça login'}
                    </button>
                    <button className="text-white text-xs font-bold underline underline-offset-4 hover:text-dourado-400 transition-colors drop-shadow-md">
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
