
import type { QuizCollection } from '../types';

export const quizzes: Record<string, QuizCollection> = {
    "HISTÓRIA": {
        "Revolução Francesa": [
            { question: "Qual evento é considerado o estopim da Revolução Francesa?", options: ["A Queda da Bastilha", "A convocação dos Estados Gerais", "A morte de Luís XVI", "O Juramento da Péla"], correctAnswer: "A Queda da Bastilha" },
            { question: "Qual era o principal lema dos revolucionários franceses?", options: ["Pão, Terra e Liberdade", "Liberdade, Igualdade e Fraternidade", "Ordem e Progresso", "Paz, Amor e Justiça"], correctAnswer: "Liberdade, Igualdade e Fraternidade" },
            { question: "Quem foi a figura central durante o Período do Terror?", options: ["Napoleão Bonaparte", "Marquês de Lafayette", "Maximilien Robespierre", "Georges Danton"], correctAnswer: "Maximilien Robespierre" },
            { question: "O que foi o Golpe de 18 de Brumário?", options: ["A ascensão dos Jacobinos ao poder", "A execução do rei Luís XVI", "O fim da monarquia constitucional", "A tomada de poder por Napoleão Bonaparte"], correctAnswer: "A tomada de poder por Napoleão Bonaparte" },
            { question: "A sociedade francesa pré-revolucionária era dividida em:", options: ["Patrícios e Plebeus", "Senhores e Servos", "Três Estados (Clero, Nobreza, Povo)", "Burguesia e Proletariado"], correctAnswer: "Três Estados (Clero, Nobreza, Povo)" },
        ],
        "Guerra Fria": [
            { question: "A Guerra Fria foi um conflito ideológico entre quais duas superpotências?", options: ["Alemanha e Japão", "Estados Unidos e União Soviética", "Inglaterra e França", "China e Índia"], correctAnswer: "Estados Unidos e União Soviética" },
            { question: "O que simbolizava a 'Cortina de Ferro'?", options: ["A fronteira militar entre Coreia do Norte e Sul", "A divisão física e ideológica da Europa", "O programa espacial soviético", "O arsenal nuclear dos EUA"], correctAnswer: "A divisão física e ideológica da Europa" },
            { question: "Qual foi a aliança militar liderada pelos Estados Unidos durante a Guerra Fria?", options: ["Pacto de Varsóvia", "Tríplice Aliança", "OTAN (Organização do Tratado do Atlântico Norte)", "Liga das Nações"], correctAnswer: "OTAN (Organização do Tratado do Atlântico Norte)" },
            { question: "A Crise dos Mísseis de 1962 envolveu a instalação de mísseis soviéticos em qual país?", options: ["Vietnã", "Alemanha Oriental", "Cuba", "Afeganistão"], correctAnswer: "Cuba" },
            { question: "Qual evento é considerado o marco do fim da Guerra Fria?", options: ["A Guerra do Vietnã", "A queda do Muro de Berlim", "A crise do petróleo de 1973", "A Revolução Cubana"], correctAnswer: "A queda do Muro de Berlim" },
        ],
    },
    "GEOGRAFIA": {
        "Biomas Brasileiros": [
            { question: "Qual é o maior bioma do Brasil em extensão territorial?", options: ["Cerrado", "Mata Atlântica", "Amazônia", "Pampa"], correctAnswer: "Amazônia" },
            { question: "Qual bioma é conhecido como a 'savana brasileira'?", options: ["Caatinga", "Pantanal", "Cerrado", "Pampa"], correctAnswer: "Cerrado" },
        ],
    },
    "FILOSOFIA": {
        "Filosofia Grega Clássica": [
            { question: "Qual filósofo é famoso pelo método da maiêutica e pela frase 'Só sei que nada sei'?", options: ["Platão", "Aristóteles", "Sócrates", "Pitágoras"], correctAnswer: "Sócrates" },
            { question: "A 'Alegoria da Caverna' foi escrita por qual pensador para explicar sua Teoria das Ideias?", options: ["Heráclito", "Parmênides", "Demócrito", "Platão"], correctAnswer: "Platão" },
        ],
    },
    "SOCIOLOGIA": {
        "Max Weber: Ação Social": [
            { question: "Qual das seguintes NÃO é um tipo de 'ação social' segundo Max Weber?", options: ["Ação racional com relação a fins", "Ação afetiva", "Ação tradicional", "Ação coercitiva"], correctAnswer: "Ação coercitiva" },
        ],
    },
    "ENSINO RELIGIOSO": {
        "Diversidade e Fundamentos": [
            { question: "O que significa o termo 'sincretismo religioso'?", options: ["A proibição de cultos", "A fusão de elementos de diferentes crenças", "A negação de toda divindade", "O estudo científico das religiões"], correctAnswer: "A fusão de elementos de diferentes crenças" },
            { question: "Qual é o principal objetivo do diálogo inter-religioso?", options: ["Converter outras pessoas", "Promover a paz e o respeito mútuo", "Unificar todas as religiões em uma só", "Debater quem está certo"], correctAnswer: "Promover a paz e o respeito mútuo" },
            { question: "O Brasil é considerado um Estado Laico. Isso significa que:", options: ["O país não permite religiões", "O Estado possui uma religião oficial", "Há separação entre Estado e Igreja, garantindo liberdade a todos", "Apenas religiões cristãs são permitidas"], correctAnswer: "Há separação entre Estado e Igreja, garantindo liberdade a todos" },
            { question: "Qual das religiões abaixo é considerada monoteísta?", options: ["Hinduísmo", "Islamismo", "Budismo", "Xintoísmo"], correctAnswer: "Islamismo" }
        ]
    }
};
