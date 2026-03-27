export const API_BASE_URL = 'http://localhost:3001/api/v1';

export const API_ROUTES = {
    CHAT: `${API_BASE_URL}/chat`,
    SESSIONS: `${API_BASE_URL}/chat/sessions`,
    GENERATE_SKILL: `${API_BASE_URL}/chat/generate-skill`,
} as const;
