
import type { ContentCollection } from '../types';

export const initialContent: ContentCollection = {
    "Exercícios": [
        { 
            id: 'ex1', 
            title: 'Simulado ENEM: História Geral', 
            description: '30 questões comentadas cobrindo desde a Antiguidade até a Idade Contemporânea.', 
            type: 'Exercício', 
            url: '#' 
        },
        { 
            id: 'ex2', 
            title: 'Lista de Fixação: Geopolítica Mundial', 
            description: 'Exercícios práticos sobre conflitos atuais, blocos econômicos e nova ordem mundial.', 
            type: 'PDF', 
            url: '#' 
        },
        { 
            id: 'ex3', 
            title: 'Questões de Sociologia: Os Clássicos', 
            description: 'Foco em Marx, Durkheim e Weber com questões de vestibulares recentes.', 
            type: 'Exercício', 
            url: '#' 
        },
        { 
            id: 'ex4', 
            title: 'Desafio de Lógica e Ética', 
            description: 'Problemas práticos de filosofia para desenvolver o pensamento crítico.', 
            type: 'Link', 
            url: '#' 
        },
    ],
    "Vídeo Aulas": [
        { 
            id: 'vd1', 
            title: 'Masterclass: A Era Vargas', 
            description: 'Uma análise profunda dos 15 anos que transformaram o Brasil moderno.', 
            type: 'Vídeo', 
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' 
        },
        { 
            id: 'vd2', 
            title: 'Geografia Física: Tectonismo e Vulcanismo', 
            description: 'Vídeo aula dinâmica com animações sobre o movimento das placas tectônicas.', 
            type: 'Vídeo', 
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' 
        },
        { 
            id: 'vd3', 
            title: 'Entendendo a Modernidade Líquida', 
            description: 'Série de vídeos explicando os principais conceitos de Zygmunt Bauman.', 
            type: 'Vídeo', 
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' 
        },
        { 
            id: 'vd4', 
            title: 'Introdução ao Pensamento de Platão', 
            description: 'Aula essencial sobre o Mundo das Ideias e o Mito da Caverna.', 
            type: 'Vídeo', 
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' 
        },
    ],
    "PDFs": [
        { 
            id: 'pdf1', 
            title: 'E-book: Resumo de História do Brasil', 
            description: 'Do Descobrimento à Nova República. Ideal para revisões rápidas.', 
            type: 'PDF', 
            url: '#' 
        },
        { 
            id: 'pdf2', 
            title: 'Mapa Mental: Ciclo das Rochas', 
            description: 'Esquema visual colorido para facilitar a memorização dos processos geológicos.', 
            type: 'PDF', 
            url: '#' 
        },
        { 
            id: 'pdf3', 
            title: 'Guia de Conceitos Sociológicos', 
            description: 'Dicionário prático com os termos mais utilizados em provas de sociologia.', 
            type: 'PDF', 
            url: '#' 
        },
        { 
            id: 'pdf4', 
            title: 'Apostila de Filosofia Política', 
            description: 'Material completo sobre Maquiavel, Hobbes, Locke e Rousseau.', 
            type: 'PDF', 
            url: '#' 
        },
    ],
    "Apresentação": [
        { 
            id: 'ppt1', 
            title: 'Slides: Revolução Industrial', 
            description: 'Apresentação completa com imagens da época e mapas das primeiras indústrias.', 
            type: 'Apresentação', 
            url: '#' 
        },
        { 
            id: 'ppt2', 
            title: 'Prezi: Globalização e Meio Ambiente', 
            description: 'Apresentação interativa sobre os impactos do consumo no planeta.', 
            type: 'Link', 
            url: '#' 
        },
        { 
            id: 'ppt3', 
            title: 'Slides: Estrutura Social Brasileira', 
            description: 'Gráficos e dados atualizados sobre a estratificação social no Brasil.', 
            type: 'Apresentação', 
            url: '#' 
        },
    ],
    "ENEM": [
        { 
            id: 'enem1', 
            title: 'Manual da Redação Nota 1000', 
            description: 'Estruturas prontas, conectivos e repertórios coringa para qualquer tema.', 
            type: 'PDF', 
            url: '#' 
        },
        { 
            id: 'enem2', 
            title: 'Checklist: O que mais cai no ENEM', 
            description: 'Levantamento estatístico dos temas mais recorrentes nos últimos 10 anos.', 
            type: 'PDF', 
            url: '#' 
        },
        { 
            id: 'enem3', 
            title: 'Simulado de Ciências Humanas', 
            description: 'Prova completa com 45 questões no modelo TRI para treino de tempo.', 
            type: 'Exercício', 
            url: '#' 
        },
        { 
            id: 'enem4', 
            title: 'Cronograma de Estudos 100 Dias', 
            description: 'Plano diário de estudos para a reta final antes da prova do ENEM.', 
            type: 'Link', 
            url: '#' 
        },
    ],
};
