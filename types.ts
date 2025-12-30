
export interface Article {
    title: string;
    summary: string;
    imageUrl: string | string[];
    category?: string;
}

export interface Subject {
    name: string;
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: string;
}

export type QuizCollection = Record<string, QuizQuestion[]>;

// New types for content management
export type ContentItemType = 'PDF' | 'Vídeo' | 'Apresentação' | 'Exercício' | 'Link';
export type ContentCategory = 'Exercícios' | 'Vídeo Aulas' | 'PDFs' | 'Apresentação' | 'ENEM';

export interface ContentItem {
    id: string;
    title: string;
    description: string;
    type: ContentItemType;
    url: string;
}

export type ContentCollection = Record<ContentCategory, ContentItem[]>;
