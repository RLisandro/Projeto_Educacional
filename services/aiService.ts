import type { Article } from '../types';

// Serviço de IA do EducaBot — usa o Puter.js (https://js.puter.com/v2/),
// um provedor de IA gratuito e sem necessidade de chave de API.
// O script do Puter.js precisa estar carregado no index.html:
//   <script src="https://js.puter.com/v2/"></script>
// Modelo leve e gratuito usado em todas as chamadas:
const AI_MODEL = 'gpt-5.4-nano';

declare global {
    interface Window {
        puter: any;
    }
}

function getPuter() {
    if (typeof window === 'undefined' || !window.puter) {
        throw new Error(
            "O serviço de IA (Puter.js) não foi carregado. Verifique se o script https://js.puter.com/v2/ está incluído no index.html."
        );
    }
    return window.puter;
}

async function chatWithAI(systemInstruction: string, userContent: string): Promise<string> {
    const puter = getPuter();

    const response = await puter.ai.chat(
        [
            { role: 'system', content: systemInstruction },
            { role: 'user', content: userContent },
        ],
        { model: AI_MODEL }
    );

    const text = typeof response === 'string' ? response : response?.message?.content;

    if (!text) {
        throw new Error("A resposta da IA está vazia.");
    }

    return text;
}

export async function askAI(subject: string, skill: string, question: string): Promise<string> {
    try {
        const systemInstruction = `Você é o 'EducaBot', um tutor virtual especializado em ${subject}. Sua habilidade especial para esta tarefa é: '${skill}'. Sua missão é usar essa habilidade para explicar o tópico a seguir de forma clara, concisa e didática, como se estivesse falando com um estudante do ensino médio no Brasil. Evite jargões complexos, use analogias se possível e estruture a resposta para fácil compreensão.`;

        return await chatWithAI(systemInstruction, question);
    } catch (error) {
        console.error("Error calling AI service:", error);
        throw new Error("Falha ao comunicar com o serviço de IA.");
    }
}

export async function summarizeArticle(article: Article): Promise<string> {
    try {
        const systemInstruction = `Você é o 'EducaBot', um assistente de estudo. Sua tarefa é criar um resumo detalhado e didático para um estudante do ensino médio no Brasil.`;
        const contents = `Por favor, crie um resumo do seguinte artigo, com cerca de 100 a 150 palavras, explicando os conceitos chave de forma clara. Título do Artigo: "${article.title}". Resumo original: "${article.summary}".`;

        return await chatWithAI(systemInstruction, contents);
    } catch (error) {
        console.error("Error calling AI service for summary:", error);
        throw new Error("Falha ao gerar o resumo com a IA.");
    }
}

export async function summarizeText(text: string): Promise<string> {
    try {
        const systemInstruction = `Você é o 'EducaBot', um assistente de estudo. Sua tarefa é resumir o texto a seguir de forma clara e concisa, ideal para um estudante. Destaque os pontos principais.`;
        const contents = `Por favor, resuma o seguinte texto: "${text}"`;

        return await chatWithAI(systemInstruction, contents);
    } catch (error) {
        console.error("Error calling AI service for text summary:", error);
        throw new Error("Falha ao gerar o resumo com a IA.");
    }
}

export async function translateText(text: string, sourceLang: string, targetLang: string): Promise<string> {
    try {
        const sourceLanguage = sourceLang === 'auto' ? 'detectar idioma' : sourceLang;

        const systemInstruction = `Você é um tradutor de IA. Sua única função é traduzir o texto fornecido do idioma de origem para o idioma de destino da forma mais precisa e natural possível.`;
        const contents = `Traduza o seguinte texto de '${sourceLanguage}' para '${targetLang}'. Retorne APENAS o texto traduzido, sem nenhuma saudação, explicação, formatação ou texto adicional.\n\nTexto para traduzir: "${text}"`;

        const result = await chatWithAI(systemInstruction, contents);
        return result.trim();
    } catch (error) {
        console.error("Error calling AI service for translation:", error);
        throw new Error("Falha ao gerar a tradução com a IA.");
    }
}
