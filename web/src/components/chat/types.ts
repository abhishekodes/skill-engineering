export interface Session {
    _id: string;
    title: string;
    createdAt: string;
}

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    sessionId?: string;
    timestamp: Date;
}
