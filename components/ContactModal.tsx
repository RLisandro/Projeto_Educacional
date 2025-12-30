
import React, { useEffect, useRef, useState } from 'react';
import { XIcon } from './icons/XIcon';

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

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
            // Reset form when modal opens
            setName('');
            setEmail('');
            setSubject('');
            setFeedbackType(null);
            setMessage('');
            setErrors({});
            setSubmitStatus('idle');
        }
        return () => {
           window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            // In a real application, you would send this data to a backend
            console.log('Feedback submitted:', { name, email, subject, feedbackType, message });
            setSubmitStatus('success');
            // Optionally clear form after successful submission
            setName('');
            setEmail('');
            setSubject('');
            setFeedbackType(null);
            setMessage('');
        } else {
            setSubmitStatus('error');
        }
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 dark:bg-opacity-80 flex items-center justify-center p-4 z-50"
            onClick={onClose}
        >
            <div
                ref={modalRef}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale transition-colors duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
                        Fale Conosco
                    </h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors" aria-label="Fechar modal">
                        <XIcon className="h-6 w-6" />
                    </button>
                </header>
                <div className="p-6 overflow-y-auto text-gray-700 dark:text-gray-300 space-y-4 flex-grow">
                    <p>
                        Adoramos ouvir você! Use o formulário abaixo para enviar suas dúvidas, sugestões ou feedback.
                    </p>
                    {submitStatus === 'success' && (
                        <div role="alert" className="bg-green-100 dark:bg-green-900/40 border border-green-400 text-green-700 dark:text-green-200 px-4 py-3 rounded relative animate-fade-in">
                            <strong className="font-bold">Sucesso!</strong>
                            <span className="block sm:inline ml-2">Feedback enviado com sucesso! Agradecemos sua mensagem.</span>
                        </div>
                    )}
                    {submitStatus === 'error' && (
                        <div role="alert" className="bg-red-100 dark:bg-red-900/40 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded relative animate-fade-in">
                            <strong className="font-bold">Erro!</strong>
                            <span className="block sm:inline ml-2">Por favor, corrija os erros no formulário e tente novamente.</span>
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="contact-name" className="block text-sm font-medium mb-1">Nome:</label>
                            <input
                                type="text"
                                id="contact-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={`w-full p-2 border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                required
                                aria-invalid={!!errors.name}
                                aria-describedby={errors.name ? 'error-name' : undefined}
                            />
                            {errors.name && <p id="error-name" className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label htmlFor="contact-email" className="block text-sm font-medium mb-1">E-mail:</label>
                            <input
                                type="email"
                                id="contact-email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`w-full p-2 border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                required
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? 'error-email' : undefined}
                            />
                            {errors.email && <p id="error-email" className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                        <div>
                            <label htmlFor="contact-subject" className="block text-sm font-medium mb-1">Assunto:</label>
                            <input
                                type="text"
                                id="contact-subject"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                className={`w-full p-2 border ${errors.subject ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                required
                                aria-invalid={!!errors.subject}
                                aria-describedby={errors.subject ? 'error-subject' : undefined}
                            />
                            {errors.subject && <p id="error-subject" className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                        </div>
                        <div>
                            <p className="block text-sm font-medium mb-1">Você está enviando uma mensagem de:</p>
                            <div className={`flex flex-wrap gap-4 p-3 rounded-md border ${errors.feedbackType ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-gray-50 dark:bg-gray-700`} role="radiogroup" aria-labelledby="feedback-type-label">
                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="feedbackType"
                                        value="satisfaction"
                                        checked={feedbackType === 'satisfaction'}
                                        onChange={() => setFeedbackType('satisfaction')}
                                        className="form-radio h-4 w-4 text-green-600 focus:ring-green-500"
                                        aria-label="Satisfação"
                                    />
                                    <i className="fa-solid fa-face-smile text-green-600 ml-2 mr-1"></i>
                                    <span className="text-sm font-medium">Satisfação</span>
                                </label>
                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="feedbackType"
                                        value="repulsion"
                                        checked={feedbackType === 'repulsion'}
                                        onChange={() => setFeedbackType('repulsion')}
                                        className="form-radio h-4 w-4 text-red-600 focus:ring-red-500"
                                        aria-label="Repulsa"
                                    />
                                    <i className="fa-solid fa-face-frown text-red-600 ml-2 mr-1"></i>
                                    <span className="text-sm font-medium">Repulsa</span>
                                </label>
                            </div>
                            {errors.feedbackType && <p id="error-feedback-type" className="text-red-500 text-xs mt-1">{errors.feedbackType}</p>}
                        </div>
                        <div>
                            <label htmlFor="contact-message" className="block text-sm font-medium mb-1">Mensagem:</label>
                            <textarea
                                id="contact-message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                rows={5}
                                className={`w-full p-2 border ${errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md resize-y focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                                required
                                aria-invalid={!!errors.message}
                                aria-describedby={errors.message ? 'error-message' : undefined}
                            />
                            {errors.message && <p id="error-message" className="text-red-500 text-xs mt-1">{errors.message}</p>}
                        </div>
                        <button 
                            type="submit"
                            className="w-full bg-blue-700 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-800 transition-colors"
                        >
                            Enviar Mensagem
                        </button>
                    </form>
                </div>
                 <footer className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 text-right rounded-b-lg transition-colors duration-300">
                    <button 
                        onClick={onClose}
                        className="bg-slate-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-slate-700 transition-colors"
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
