import { ChatContainer } from "@/components/chat/ChatContainer";
import { ApiService } from "@/lib/api-service";
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "AI Architect Dialogue",
    description: "Interact with our AI Architect to engineer documentation into powerful skills.",
};

async function getSessions() {
    try {
        return await ApiService.getSessions({ cache: 'no-store' });
    } catch (error) {
        console.error("Failed to fetch sessions in SSR:", error);
        return [];
    }
}

export default async function ChatPage() {
    const initialSessions = await getSessions();

    return (
        <ChatContainer initialSessions={initialSessions} />
    );
}
