
import type { ContentCollection } from '../types';

// Placeholder data for the new content sections
export const initialContent: ContentCollection = {
    "Exercícios": [
        { id: 'ex1', title: 'Lista de Exercícios - Revolução Francesa', description: 'Teste seus conhecimentos sobre a Revolução Francesa com 10 questões de múltipla escolha.', type: 'PDF', url: '/downloads/exercicios-rev-francesa.pdf' },
        { id: 'ex2', title: 'Exercícios de Análise Sintática', description: 'Pratique a identificação de sujeitos, predicados e complementos verbais.', type: 'Link', url: '#' },
    ],
    "Vídeo Aulas": [
        { id: 'vd1', title: 'A Queda do Império Romano', description: 'Uma vídeo aula completa sobre os fatores que levaram ao fim do Império Romano do Ocidente.', type: 'Vídeo', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { id: 'vd2', title: 'Introdução à Sociologia Clássica', description: 'Conheça os pensamentos de Marx, Durkheim e Weber nesta aula introdutória.', type: 'Vídeo', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
    ],
    "PDFs": [
        { id: 'pdf1', title: 'Resumo Completo - Segunda Guerra Mundial', description: 'Um PDF detalhado com os principais eventos, batalhas e consequências da Segunda Guerra.', type: 'PDF', url: '/downloads/resumo-segunda-guerra.pdf' },
        { id: 'pdf2', title: 'Apostila de Biomas Brasileiros', description: 'Material de apoio completo sobre todos os biomas do Brasil, com mapas e imagens.', type: 'PDF', url: '/downloads/apostila-biomas.pdf' },
    ],
    "Apresentação": [
        { id: 'ppt1', title: 'Slides - O Iluminismo', description: 'Apresentação em slides (PowerPoint) sobre os principais filósofos e ideias do Iluminismo.', type: 'Apresentação', url: '/downloads/slides-iluminismo.pptx' },
    ],
    "ENEM": [
        { id: 'enem1', title: 'Guia de Redação Nota 1000', description: 'Dicas e estratégias para construir uma redação excelente no ENEM.', type: 'PDF', url: '/downloads/guia-redacao-enem.pdf' },
        { id: 'enem2', title: 'Provas Anteriores - 2022', description: 'Baixe a prova completa do ENEM 2022 com gabarito.', type: 'Link', url: '#' },
    ],
};
