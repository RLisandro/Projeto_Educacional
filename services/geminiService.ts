
import { GoogleGenAI } from "@google/genai";
import type { Article } from '../types';

export async function askAI(subject: string, skill: string, question: string): Promise<string> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const systemInstruction = `Você é o 'EducaBot', um tutor virtual especializado em ${subject}. Sua habilidade especial para esta tarefa é: '${skill}'. Sua missão é usar essa habilidade para explicar o tópico a seguir de forma clara, concisa e didática, como se estivesse falando com um estudante do ensino médio no Brasil. Evite jargões complexos, use analogias se possível e estruture a resposta para fácil compreensão.`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: question,
            config: {
                systemInstruction,
                temperature: 0.5,
                topP: 0.95,
                topK: 64,
            }
        });

        if (response.text) {
             return response.text;
        } else {
            throw new Error("A resposta da IA está vazia.");
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Falha ao comunicar com o serviço de IA.");
    }
}


export async function summarizeArticle(article: Article): Promise<string> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const systemInstruction = `Você é o 'EducaBot', um assistente de estudo. Sua tarefa é criar um resumo detalhado e didático para um estudante do ensino médio no Brasil.`;
        const contents = `Por favor, crie um resumo do seguinte artigo, com cerca de 100 a 150 palavras, explicando os conceitos chave de forma clara. Título do Artigo: "${article.title}". Resumo original: "${article.summary}".`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: contents,
            config: {
                systemInstruction,
                temperature: 0.6,
                topP: 0.95,
                topK: 64,
            }
        });
        
        if (response.text) {
             return response.text;
        } else {
            throw new Error("A IA não conseguiu gerar um resumo.");
        }

    } catch (error) {
        console.error("Error calling Gemini API for summary:", error);
        throw new Error("Falha ao gerar o resumo com a IA.");
    }
}

export async function summarizeText(text: string): Promise<string> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const systemInstruction = `Você é o 'EducaBot', um assistente de estudo. Sua tarefa é resumir o texto a seguir de forma clara e concisa, ideal para um estudante. Destaque os pontos principais.`;
        const contents = `Por favor, resuma o seguinte texto: "${text}"`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: contents,
            config: {
                systemInstruction,
                temperature: 0.5,
                topP: 0.95,
                topK: 64,
            }
        });
        
        if (response.text) {
             return response.text;
        } else {
            throw new Error("A IA não conseguiu gerar um resumo.");
        }

    } catch (error) {
        console.error("Error calling Gemini API for text summary:", error);
        throw new Error("Falha ao gerar o resumo com a IA.");
    }
}

export async function translateText(text: string, sourceLang: string, targetLang: string): Promise<string> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const sourceLanguage = sourceLang === 'auto' ? 'detectar idioma' : sourceLang;
        
        const systemInstruction = `Você é um tradutor de IA. Sua única função é traduzir o texto fornecido do idioma de origem para o idioma de destino da forma mais precisa e natural possível.`;
        const contents = `Traduza o seguinte texto de '${sourceLanguage}' para '${targetLang}'. Retorne APENAS o texto traduzido, sem nenhuma saudação, explicação, formatação ou texto adicional.\n\nTexto para traduzir: "${text}"`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: contents,
            config: {
                systemInstruction,
                temperature: 0.2,
            }
        });
        
        if (response.text) {
             return response.text.trim();
        } else {
            throw new Error("A IA não conseguiu gerar uma tradução.");
        }

    } catch (error) {
        console.error("Error calling Gemini API for translation:", error);
        throw new Error("Falha ao gerar a tradução com a IA.");
    }
}