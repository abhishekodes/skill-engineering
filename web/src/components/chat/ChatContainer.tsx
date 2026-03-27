'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Session, Message } from './types';
import { Sidebar } from './Sidebar';
import { Messages } from './Messages';
import { ChatInput } from './ChatInput';
import { NoiseOverlay } from './NoiseOverlay';

import { ApiService } from '@/lib/api-service';

import { Menu } from 'lucide-react';

interface ChatContainerProps {
    initialSessions: Session[];
}

export const ChatContainer: React.FC<ChatContainerProps> = ({ initialSessions }) => {
    const [sessions, setSessions] = useState<Session[]>(initialSessions);
    const [currentSessionId, setCurrentSessionId] = useState<string | null>(
        initialSessions.length > 0 ? initialSessions[0]._id : null
    );
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Load messages when session changes
    useEffect(() => {
        if (currentSessionId) {
            fetchSessionHistory(currentSessionId);
        } else {
            setMessages([]);
        }
    }, [currentSessionId]);

    const handleSessionSelect = (id: string) => {
        if (id === currentSessionId) return;
        setCurrentSessionId(id);
        setMessages([]); // Clear messages immediately for instant feedback
        setIsSidebarOpen(false); // Close sidebar on mobile after selection
    };

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const fetchSessions = async () => {
        try {
            const data = await ApiService.getSessions();
            setSessions(data);
        } catch (error) {
            console.error('Failed to fetch sessions:', error);
        }
    };

    const fetchSessionHistory = async (sessionId: string) => {
        setIsLoading(true);
        try {
            const history = await ApiService.getSessionHistory(sessionId);
            setMessages(history.map((m: any) => ({
                id: m._id,
                role: m.role,
                content: m.content,
                timestamp: new Date(m.createdAt)
            })));
        } catch (error) {
            console.error('Failed to fetch history:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewChat = async () => {
        const title = `Chat ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        try {
            const newSession = await ApiService.createSession(title);
            setSessions(prev => [newSession, ...prev]);
            setCurrentSessionId(newSession._id);
            setMessages([]);
            setIsSidebarOpen(false);
        } catch (error) {
            console.error('Failed to create session:', error);
        }
    };

    const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();
        try {
            await ApiService.deleteSession(sessionId);
            setSessions(prev => prev.filter(s => s._id !== sessionId));
            if (currentSessionId === sessionId) {
                setCurrentSessionId(null);
                setMessages([]);
            }
        } catch (error) {
            console.error('Failed to delete session:', error);
        }
    };

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: new Date()
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputValue("");
        setIsLoading(true);

        try {
            const data = await ApiService.sendMessage(userMessage.content, currentSessionId);

            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.answer,
                timestamp: new Date()
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error('Failed to send message:', error);
            const errorMessage: Message = {
                id: (Date.now() + 2).toString(),
                role: 'assistant',
                content: "Sorry, I'm having trouble connecting to the server. Please check your quota or connection.",
                timestamp: new Date()
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f3ee] text-[#0a0a0f] font-['DM_Sans'] text-[17px] leading-relaxed flex overflow-hidden h-screen w-full relative">
            <NoiseOverlay />

            <Sidebar
                sessions={sessions}
                currentSessionId={currentSessionId}
                onSessionSelect={handleSessionSelect}
                onNewChat={handleNewChat}
                onDeleteSession={handleDeleteSession}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col relative overflow-hidden bg-white/40 w-full">
                <header className="w-full px-4 lg:px-8 py-4 lg:py-6 flex items-center border-b border-[#0a0a0f]/5 backdrop-blur-md bg-white/80 sticky top-0 z-50 gap-4">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden p-2 hover:bg-[#0a0a0f]/5 rounded-lg transition-colors"
                    >
                        <Menu size={20} />
                    </button>

                    <div className="flex flex-col flex-1 truncate">
                        <span className="font-['DM_Mono'] text-[9px] lg:text-[10px] uppercase tracking-widest opacity-40 mb-0.5 lg:mb-1">Active Session</span>
                        <h2 className="font-['Syne'] font-bold text-base lg:text-lg tracking-tight truncate max-w-[250px] lg:max-w-[400px]">
                            {sessions.find(s => s._id === currentSessionId)?.title || 'New Dialogue'}
                        </h2>
                    </div>
                </header>

                <main className="flex-1 flex flex-col p-4 lg:p-8 overflow-hidden items-center relative w-full">
                    <Messages
                        messages={messages}
                        isLoading={isLoading}
                        scrollRef={scrollRef}
                    />

                    <ChatInput
                        value={inputValue}
                        onChange={setInputValue}
                        onSend={handleSendMessage}
                        isLoading={isLoading}
                    />
                </main>
            </div>

            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap');
                
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                
                ::selection {
                    background: #ff3c00;
                    color: white;
                }
            `}</style>
        </div>
    );
};
