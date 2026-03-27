import { API_ROUTES } from './api-config';

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options?.headers || {}),
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: response.statusText }));
        throw Error(error.message || `API Error: ${response.status}`);
    }

    return response.json();
}

export const ApiService = {
    // Session Management
    getSessions: (options?: RequestInit) =>
        apiFetch<any[]>(API_ROUTES.SESSIONS, options),

    createSession: (title: string) =>
        apiFetch<any>(API_ROUTES.SESSIONS, {
            method: 'POST',
            body: JSON.stringify({ title }),
        }),

    getSessionHistory: (sessionId: string, options?: RequestInit) =>
        apiFetch<any[]>(`${API_ROUTES.SESSIONS}/${sessionId}`, options),

    deleteSession: (sessionId: string) =>
        apiFetch<void>(`${API_ROUTES.SESSIONS}/${sessionId}`, {
            method: 'DELETE',
        }),

    // Chat
    sendMessage: (message: string, sessionId: string | null) =>
        apiFetch<{ answer: string }>(API_ROUTES.CHAT, {
            method: 'POST',
            body: JSON.stringify({ message, sessionId }),
        }),
};
