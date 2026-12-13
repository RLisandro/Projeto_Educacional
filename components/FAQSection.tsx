
import React, { useState } from 'react';

interface FAQItem {
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        question: "O acesso ao portal é gratuito?",
        answer: "Sim! Todo o conteúdo do Educação e Mais, incluindo artigos, quizzes e ferramentas de IA, é totalmente gratuito para estudantes e professores."
    },
    {
        question: "Preciso criar uma conta para usar?",
        answer: "Não é obrigatório. Você pode acessar a maioria dos conteúdos sem login. No entanto, criar uma conta permite salvar seu progresso nos quizzes e receber recomendações personalizadas."
    },
    {
        question: "Como funciona o Chat Tira-Dúvidas com IA?",
        answer: "Nosso assistente virtual 'EducaBot' utiliza inteligência artificial avançada para responder suas perguntas. Basta clicar no botão 'Chat Tira-Dúvidas' na seção de IA, selecionar a matéria e digitar sua dúvida."
    },
    {
        question: "Os materiais seguem a BNCC?",
        answer: "Sim, todos os nossos conteúdos são desenvolvidos com base nas diretrizes da Base Nacional Comum Curricular (BNCC) para o Ensino Fundamental II e Ensino Médio, garantindo relevância para seus estudos."
    },
    {
        question: "Posso baixar os materiais em PDF?",
        answer: "Com certeza! Na seção de 'PDFs' acessível pelo menu superior, você encontra resumos, listas de exercícios e guias de estudo disponíveis para download gratuito."
    },
    {
        question: "Como posso sugerir um novo tema ou matéria?",
        answer: "Adoramos sugestões! Utilize o botão 'Fale Conosco' no rodapé da página para enviar suas ideias. Nossa equipe pedagógica avalia todas as sugestões para as próximas atualizações."
    }
];

const FAQSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-white dark:bg-neutral-800 rounded-lg border border-gray-200 dark:border-neutral-700 p-6 shadow-sm transition-colors duration-300">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
                <i className="fa-solid fa-circle-question text-petroleo-600 dark:text-petroleo-400"></i>
                Perguntas Frequentes
            </h2>
            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 dark:border-neutral-700 rounded-lg overflow-hidden transition-all duration-200 hover:border-petroleo-300 dark:hover:border-petroleo-700">
                        <button
                            className={`w-full text-left flex justify-between items-center p-4 focus:outline-none transition-colors duration-200 ${openIndex === index ? 'bg-petroleo-50 dark:bg-neutral-700/50' : 'bg-white dark:bg-neutral-800 hover:bg-gray-50 dark:hover:bg-neutral-700/30'}`}
                            onClick={() => toggleFAQ(index)}
                            aria-expanded={openIndex === index}
                        >
                            <span className="font-semibold text-gray-800 dark:text-gray-200 pr-4">
                                {faq.question}
                            </span>
                            <span className={`transform transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180 text-petroleo-600 dark:text-petroleo-400' : 'text-gray-400'}`}>
                                <i className="fa-solid fa-chevron-down"></i>
                            </span>
                        </button>
                        <div 
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="p-4 bg-gray-50 dark:bg-neutral-900/30 border-t border-gray-100 dark:border-neutral-700 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FAQSection;
