
import React, { useState, useMemo } from 'react';
import { EyeIcon } from './icons/EyeIcon';
import { EyeSlashIcon } from './icons/EyeSlashIcon';
import { InfoIcon } from './icons/InfoIcon';
import { GoogleIcon } from './icons/GoogleIcon';
import { FacebookIcon } from './icons/FacebookIcon';
import { XIcon } from './icons/XIcon';

interface AuthPageProps {
    onLoginSuccess: (role: 'admin' | 'user', userData?: { name: string; email: string }) => void;
    onCancel: () => void;
    context?: 'student' | 'admin';
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess, onCancel, context = 'student' }) => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    
    // Dynamic content based on context
    const isStudentContext = context === 'student';
    const pageTitle = isRegistering 
        ? 'Crie sua Conta' 
        : (isStudentContext ? 'Portal do Aluno' : 'Portal do Gestor');
    const pageSubtitle = isStudentContext 
        ? 'Junte-se a nós e comece a aprender hoje mesmo.' 
        : 'Acesso restrito para administração do sistema.';

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        // Check for Admin Credentials
        if (email === 'admin@portal.com' && password === 'Mestre123!') {
            onLoginSuccess('admin', { name: 'Administrador', email: email });
            return;
        } 
        
        // Check for Student Credentials
        if (email === 'aluno@portal.com' && password === 'Aluno123!') {
            onLoginSuccess('user', { name: 'Aluno Teste', email: email });
            return;
        }

        setError('Credenciais inválidas. Tente novamente.');
    };
    
    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (!username.trim()) {
            setError('Por favor, insira um nome de usuário.');
            return;
        }
        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }
        if (passwordStrength.score < 3) {
            setError('Sua senha é muito fraca. Por favor, escolha uma mais forte.');
            return;
        }
        
        // Simulation of registration
        console.log('Registering with:', { username, email, password });
        
        // Pass the actual username entered by the user
        onLoginSuccess('user', { name: username, email: email });
    };

    const passwordStrength = useMemo(() => {
        let score = 0;
        let feedback = [];
        if (!password) return { score: 0, feedback: [], label: '', color: 'bg-gray-200' };

        if (password.length >= 8) { score++; feedback.push("Pelo menos 8 caracteres."); }
        if (/[a-z]/.test(password)) { score++; feedback.push("Uma letra minúscula."); }
        if (/[A-Z]/.test(password)) { score++; feedback.push("Uma letra maiúscula."); }
        if (/\d/.test(password)) { score++; feedback.push("Um número."); }
        if (/[^A-Za-z0-9]/.test(password)) { score++; feedback.push("Um símbolo especial."); }
        
        let label = 'Muito Fraca';
        let color = 'bg-red-500';
        if (score >= 5) { label = 'Muito Forte'; color = 'bg-green-500'; }
        else if (score === 4) { label = 'Forte'; color = 'bg-emerald-500'; }
        else if (score === 3) { label = 'Boa'; color = 'bg-yellow-500'; }
        else if (score === 2) { label = 'Fraca'; color = 'bg-orange-500'; }

        return { score, feedback, label, color };
    }, [password]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-orange-100 dark:from-slate-900 dark:via-gray-900 dark:to-slate-800 p-4 relative z-50">
            <button onClick={onCancel} className="absolute top-4 right-4 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full p-2" aria-label="Fechar">
                <XIcon className="h-6 w-6" />
            </button>
            <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 space-y-6 transition-colors duration-300 border border-gray-100 dark:border-gray-700">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{pageTitle}</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">{pageSubtitle}</p>
                </div>

                {isStudentContext && (
                    <div className="flex border-b border-gray-200 dark:border-gray-700">
                        <button onClick={() => setIsRegistering(false)} className={`w-1/2 py-3 text-sm font-semibold transition-colors ${!isRegistering ? 'text-blue-600 dark:text-orange-400 border-b-2 border-blue-600 dark:border-orange-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
                            Entrar
                        </button>
                        <button onClick={() => setIsRegistering(true)} className={`w-1/2 py-3 text-sm font-semibold transition-colors ${isRegistering ? 'text-blue-600 dark:text-orange-400 border-b-2 border-blue-600 dark:border-orange-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
                            Cadastrar
                        </button>
                    </div>
                )}

                {error && <p className="text-sm text-red-500 text-center bg-red-50 dark:bg-red-900/30 p-2 rounded-md">{error}</p>}
                
                <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
                    {isRegistering && (
                        <div>
                            <label htmlFor="username" className="text-sm font-bold text-gray-700 dark:text-gray-300">Nome de Usuário</label>
                            {/* Tooltip implementation: 'has-tooltip' on container, 'tooltip' on the message div */}
                            <div className="relative mt-1 has-tooltip">
                                <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full px-4 py-2 text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                                <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                    <InfoIcon className="h-5 w-5 text-gray-400" />
                                </span>
                                <div className="tooltip">Apenas letras e números.</div>
                            </div>
                        </div>
                    )}
                    <div>
                        <label htmlFor="email" className="text-sm font-bold text-gray-700 dark:text-gray-300">Email</label>
                        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 w-full px-4 py-2 text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    </div>
                    <div>
                        <label htmlFor="password" className="text-sm font-bold text-gray-700 dark:text-gray-300">Senha</label>
                        <div className="relative mt-1 has-tooltip">
                            <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-2 pr-10 text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                             <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
                                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                            </button>
                            {isRegistering && <div className="tooltip w-max max-w-[200px] text-center">Mínimo 8 caracteres, 1 maiúscula, 1 minúscula, 1 número, 1 símbolo.</div>}
                        </div>
                    </div>

                    {isRegistering && (
                        <>
                            <div className="flex items-center gap-2">
                                <div className={`w-1/5 h-2 rounded-full transition-colors ${passwordStrength.score > 0 ? passwordStrength.color : 'bg-gray-200 dark:bg-gray-600'}`}></div>
                                <div className={`w-1/5 h-2 rounded-full transition-colors ${passwordStrength.score > 1 ? passwordStrength.color : 'bg-gray-200 dark:bg-gray-600'}`}></div>
                                <div className={`w-1/5 h-2 rounded-full transition-colors ${passwordStrength.score > 2 ? passwordStrength.color : 'bg-gray-200 dark:bg-gray-600'}`}></div>
                                <div className={`w-1/5 h-2 rounded-full transition-colors ${passwordStrength.score > 3 ? passwordStrength.color : 'bg-gray-200 dark:bg-gray-600'}`}></div>
                                <div className={`w-1/5 h-2 rounded-full transition-colors ${passwordStrength.score > 4 ? passwordStrength.color : 'bg-gray-200 dark:bg-gray-600'}`}></div>
                            </div>

                            <div>
                                <label htmlFor="confirmPassword" className="text-sm font-bold text-gray-700 dark:text-gray-300">Confirmar Senha</label>
                                <input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 w-full px-4 py-2 text-gray-900 dark:text-gray-200 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                            </div>
                        </>
                    )}

                    {!isRegistering && (
                         <div className="flex items-center justify-between text-xs">
                             <label className="flex items-center text-gray-600 dark:text-gray-400">
                                 <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600 dark:text-orange-500 bg-gray-100 dark:bg-gray-600 border-gray-300 dark:border-gray-500 rounded focus:ring-blue-500 dark:focus:ring-orange-500"/>
                                 <span className="ml-2">Lembrar de mim</span>
                            </label>
                             <a href="#" className="font-semibold text-blue-600 dark:text-orange-400 hover:underline">Esqueceu a senha?</a>
                         </div>
                    )}
                    
                    <button type="submit" className="w-full py-2.5 px-4 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        {isRegistering ? 'Criar Conta' : 'Entrar'}
                    </button>
                </form>

                {/* Developer Hint: Remove in Production */}
                {!isRegistering && (
                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded text-xs text-yellow-800 dark:text-yellow-200 space-y-2">
                        <p className="font-bold border-b border-yellow-200 dark:border-yellow-700 pb-1">Credenciais de Teste:</p>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <span className="font-semibold block">Aluno:</span>
                                <span className="block text-gray-500 dark:text-gray-400">aluno@portal.com</span>
                                <span className="block text-gray-500 dark:text-gray-400">Aluno123!</span>
                            </div>
                            <div className="border-l border-yellow-200 dark:border-yellow-700 pl-2">
                                <span className="font-semibold block">Gestor:</span>
                                <span className="block text-gray-500 dark:text-gray-400">admin@portal.com</span>
                                <span className="block text-gray-500 dark:text-gray-400">Mestre123!</span>
                            </div>
                        </div>
                    </div>
                )}

                {isStudentContext && (
                    <>
                        <div className="flex items-center my-4">
                            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                            <span className="mx-4 text-xs font-semibold text-gray-400 dark:text-gray-500">OU</span>
                            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                            <button className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <GoogleIcon className="h-5 w-5" />
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Google</span>
                            </button>
                            <button className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                <FacebookIcon className="h-5 w-5 text-[#1877F2]" />
                                <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Facebook</span>
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AuthPage;
