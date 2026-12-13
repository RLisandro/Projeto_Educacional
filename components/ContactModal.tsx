
import React, { useEffect, useRef, useState } from 'react';
import { XIcon } from './icons/XIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type FeedbackType = 'satisfaction' | 'repulsion' | null;

const ContactModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [feedbackType, setFeedbackType] = useState<FeedbackType>(null);
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
            // Reset form when modal opens
            resetForm();
        }
        return () => {
           window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    const resetForm = () => {
        setName('');
        setEmail('');
        setSubject('');
        setFeedbackType(null);
        setMessage('');
        setErrors({});
        setSubmitStatus('idle');
        setIsLoading(false);
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!name.trim()) newErrors.name = 'O nome é obrigatório.';
        if (!email.trim()) {
            newErrors.email = 'O e-mail é obrigatório.';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'O formato do e-mail é inválido.';
        }
        if (!subject.trim()) newErrors.subject = 'O assunto é obrigatório.';
        if (!feedbackType) newErrors.feedbackType = 'Selecione um tipo de feedback.';
        if (!message.trim()) newErrors.message = 'A mensagem é obrigatória.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitStatus('idle');

        if (validateForm()) {
            setIsLoading(true);
            
            // Simulação de chamada de API
            setTimeout(() => {
                console.log('Feedback submitted:', { name, email, subject, feedbackType, message });
                setIsLoading(false);
                setSubmitStatus('success');
                // Limpa campos após sucesso (opcional, aqui mantemos para mostrar o feedback)
                setName('');
                setEmail('');
                setSubject('');
                setFeedbackType(null);
                setMessage('');
            }, 1500);
        } else {
            setSubmitStatus('error');
        }
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50 transition-opacity duration-300"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <i className="fa-solid fa-envelope-open-text text-petroleo-600 dark:text-petroleo-400"></i>
                        Fale Conosco
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors p-1" aria-label="Fechar modal">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>

                <div className="p-6 overflow-y-auto text-gray-700 dark:text-gray-300 space-y-5 flex-grow">
                    
                    {/* Alertas de Feedback */}
                    {submitStatus === 'success' && (
                        <div role="alert" className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 p-4 rounded-xl flex items-center gap-3 animate-fade-in">
                            <CheckCircleIcon className="h-6 w-6 text-emerald-500 shrink-0" />
                            <div>
                                <strong className="font-bold block text-sm">Mensagem Enviada!</strong>
                                <span className="text-xs">Agradecemos seu feedback. Responderemos em breve se necessário.</span>
                            </div>
                        </div>
                    )}

                    {submitStatus === 'error' && (
                        <div role="alert" className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 p-4 rounded-xl flex items-center gap-3 animate-fade-in">
                            <i className="fa-solid fa-triangle-exclamation text-rose-500 shrink-0 text-xl"></i>
                            <div>
                                <strong className="font-bold block text-sm">Atenção</strong>
                                <span className="text-xs">Por favor, revise os campos destacados abaixo antes de tentar novamente.</span>
                            </div>
                        </div>
                    )}

                    {!submitStatus || submitStatus === 'idle' || submitStatus === 'error' ? (
                         <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                            Sua opinião é fundamental para evoluirmos. Preencha os campos abaixo para entrar em contato com nossa equipe pedagógica.
                        </p>
                    ) : null}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="contact-name" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Seu Nome</label>
                                <input
                                    type="text"
                                    id="contact-name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={isLoading}
                                    className={`w-full p-2.5 border ${errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-gray-200 dark:border-gray-600 focus:ring-petroleo-500'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg focus:ring-2 outline-none transition-all disabled:opacity-50`}
                                    placeholder="Ex: Maria Silva"
                                />
                                {errors.name && <p className="text-rose-500 text-[10px] mt-1 font-semibold">{errors.name}</p>}
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Seu E-mail</label>
                                <input
                                    type="email"
                                    id="contact-email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                    className={`w-full p-2.5 border ${errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-gray-200 dark:border-gray-600 focus:ring-petroleo-500'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg focus:ring-2 outline-none transition-all disabled:opacity-50`}
                                    placeholder="maria@exemplo.com"
                                />
                                {errors.email && <p className="text-rose-500 text-[10px] mt-1 font-semibold">{errors.email}</p>}
                            </div>
                        </div>

                        <div>
                            <label htmlFor="contact-subject" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Assunto</label>
                            <input
                                type="text"
                                id="contact-subject"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                disabled={isLoading}
                                className={`w-full p-2.5 border ${errors.subject ? 'border-rose-500 focus:ring-rose-500' : 'border-gray-200 dark:border-gray-600 focus:ring-petroleo-500'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg focus:ring-2 outline-none transition-all disabled:opacity-50`}
                                placeholder="Sobre o que você quer falar?"
                            />
                            {errors.subject && <p className="text-rose-500 text-[10px] mt-1 font-semibold">{errors.subject}</p>}
                        </div>

                        <div>
                            <p className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">Como você avalia o portal?</p>
                            <div className={`flex flex-wrap gap-4 p-3 rounded-lg border ${errors.feedbackType ? 'border-rose-500' : 'border-gray-100 dark:border-gray-700'} bg-white dark:bg-gray-900/50`} role="radiogroup">
                                <label className="inline-flex items-center cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="feedbackType"
                                        value="satisfaction"
                                        checked={feedbackType === 'satisfaction'}
                                        onChange={() => setFeedbackType('satisfaction')}
                                        disabled={isLoading}
                                        className="form-radio h-4 w-4 text-emerald-600 focus:ring-emerald-500 disabled:opacity-50"
                                    />
                                    <i className={`fa-solid fa-face-smile ml-2 mr-1 transition-colors ${feedbackType === 'satisfaction' ? 'text-emerald-600' : 'text-gray-300 dark:text-gray-600 group-hover:text-emerald-400'}`}></i>
                                    <span className="text-xs font-medium">Satisfeito</span>
                                </label>
                                <label className="inline-flex items-center cursor-pointer group">
                                    <input
                                        type="radio"
                                        name="feedbackType"
                                        value="repulsion"
                                        checked={feedbackType === 'repulsion'}
                                        onChange={() => setFeedbackType('repulsion')}
                                        disabled={isLoading}
                                        className="form-radio h-4 w-4 text-rose-600 focus:ring-rose-500 disabled:opacity-50"
                                    />
                                    <i className={`fa-solid fa-face-frown ml-2 mr-1 transition-colors ${feedbackType === 'repulsion' ? 'text-rose-600' : 'text-gray-300 dark:text-gray-600 group-hover:text-rose-400'}`}></i>
                                    <span className="text-xs font-medium">Pode Melhorar</span>
                                </label>
                            </div>
                            {errors.feedbackType && <p className="text-rose-500 text-[10px] mt-1 font-semibold">{errors.feedbackType}</p>}
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Mensagem</label>
                            <textarea
                                id="contact-message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                disabled={isLoading}
                                rows={4}
                                className={`w-full p-2.5 border ${errors.message ? 'border-rose-500 focus:ring-rose-500' : 'border-gray-200 dark:border-gray-600 focus:ring-petroleo-500'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg resize-none focus:ring-2 outline-none transition-all disabled:opacity-50`}
                                placeholder="Escreva aqui sua sugestão ou dúvida..."
                            />
                            {errors.message && <p className="text-rose-500 text-[10px] mt-1 font-semibold">{errors.message}</p>}
                        </div>

                        <button 
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-terracota-700 dark:bg-terracota-600 text-white py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-terracota-800 dark:hover:bg-terracota-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-terracota-900/20"
                        >
                            {isLoading ? (
                                <>
                                    <LoaderIcon className="h-4 w-4" />
                                    Enviando...
                                </>
                            ) : (
                                'Enviar Mensagem'
                            )}
                        </button>
                    </form>
                </div>

                <footer className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700 text-right rounded-b-lg">
                    <button 
                        onClick={onClose}
                        disabled={isLoading}
                        className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-6 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                    >
                        Fechar
                    </button>
                </footer>
            </div>
             <style>{`
                @keyframes fade-in-scale {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
            `}</style>
        </div>
    );
};

export default ContactModal;
