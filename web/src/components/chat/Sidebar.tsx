import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Session } from './types';
import { Plus, X, MessageSquare, Trash2, Home } from 'lucide-react';

interface SidebarProps {
    sessions: Session[];
    currentSessionId: string | null;
    onSessionSelect: (id: string) => void;
    onNewChat: () => void;
    onDeleteSession: (id: string, e: React.MouseEvent) => void;
    isOpen?: boolean;
    onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
    sessions,
    currentSessionId,
    onSessionSelect,
    onNewChat,
    onDeleteSession,
    isOpen = true,
    onClose,
}) => {
    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-[#0a0a0f]/40 backdrop-blur-sm z-[100] transition-opacity lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            <aside className={`fixed lg:static inset-y-0 left-0 w-[300px] border-r border-[#0a0a0f]/10 bg-[#f5f3ee] flex flex-col z-[110] shadow-sm transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                <div className="p-6 border-b border-[#0a0a0f]/10 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-[#0a0a0f] rounded flex items-center justify-center text-[#f5f3ee] font-['Syne'] font-black text-sm group-hover:bg-[#ff3c00] transition-colors">
                            S
                        </div>
                        <span className="font-['Syne'] font-bold text-lg tracking-tight">Skill Engineering</span>
                    </Link>

                    {onClose && (
                        <button onClick={onClose} className="lg:hidden p-2 hover:bg-[#0a0a0f]/5 rounded-lg transition-colors">
                            <X size={18} />
                        </button>
                    )}
                </div>

                <div className="px-6 py-4">
                    <Button
                        onClick={() => {
                            onNewChat();
                            if (window.innerWidth < 1024 && onClose) onClose();
                        }}
                        className="w-full bg-white border border-[#0a0a0f]/10 text-[#0a0a0f] hover:bg-[#0a0a0f] hover:text-white rounded-xl h-12 font-['DM_Mono'] text-[11px] uppercase tracking-widest transition-all shadow-sm flex items-center justify-center gap-2"
                    >
                        <Plus size={16} /> New Chat
                    </Button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-hide">
                    <div className="px-2 mb-3 text-[10px] font-['DM_Mono'] uppercase tracking-[0.2em] opacity-40">Recent Chats</div>
                    {sessions.map((session) => (
                        <div
                            key={session._id}
                            onClick={() => {
                                onSessionSelect(session._id);
                                if (window.innerWidth < 1024 && onClose) onClose();
                            }}
                            className={`group relative flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${currentSessionId === session._id
                                ? 'bg-[#0a0a0f] text-white shadow-md'
                                : 'hover:bg-[#0a0a0f]/5 text-[#0a0a0f]/70 hover:text-[#0a0a0f]'
                                }`}
                        >
                            <MessageSquare size={14} className={currentSessionId === session._id ? 'text-[#ff3c00]' : 'opacity-40'} />
                            <span className="flex-1 truncate font-['DM_Mono'] text-[11px] uppercase tracking-wider pr-6">
                                {session.title}
                            </span>

                            <button
                                onClick={(e) => onDeleteSession(session._id, e)}
                                className={`absolute right-3 opacity-0 group-hover:opacity-100 p-1 hover:text-[#ff3c00] transition-all ${currentSessionId === session._id ? 'text-white/50' : 'text-[#0a0a0f]/30'
                                    }`}
                                title="Delete chat"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                    {sessions.length === 0 && (
                        <div className="px-3 py-8 text-center text-[11px] font-['DM_Mono'] opacity-30 italic">
                            No chat history yet
                        </div>
                    )}
                </div>

                <div className="p-6 border-t border-[#0a0a0f]/10">
                    <Link href="/" className="w-full">
                        <Button variant="ghost" className="w-full font-['DM_Mono'] text-[11px] uppercase tracking-widest hover:text-[#ff3c00] justify-start px-0 gap-2">
                            <Home size={14} /> ← Back Home
                        </Button>
                    </Link>
                </div>
            </aside>
        </>
    );
};
