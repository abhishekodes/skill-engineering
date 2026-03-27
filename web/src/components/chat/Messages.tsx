import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';
import { Message } from './types';

interface MessagesProps {
    messages: Message[];
    isLoading: boolean;
    scrollRef: React.RefObject<HTMLDivElement>;
}

export const Messages: React.FC<MessagesProps> = ({ messages, isLoading, scrollRef }) => {
    return (
        <div
            ref={scrollRef}
            className="w-full max-w-[850px] flex-1 overflow-y-auto space-y-6 lg:space-y-8 pb-32 scrollbar-hide"
        >
            {messages.length === 0 && !isLoading && (
                <div className="flex flex-col items-center justify-center h-full opacity-20 text-center px-6 lg:px-10">
                    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-[#0a0a0f] rounded-2xl flex items-center justify-center text-white mb-6">
                        <svg width="24" height="24" className="lg:w-8 lg:h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                        </svg>
                    </div>
                    <h3 className="font-['Syne'] font-bold text-xl lg:text-2xl mb-2">Initialize Engine</h3>
                    <p className="font-['DM_Mono'] text-[10px] lg:text-xs uppercase tracking-widest">Awaiting interaction protocols...</p>
                </div>
            )}

            {messages.map((msg: Message) => (
                <div
                    key={msg.id}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-400`}
                >
                    <div className={`max-w-[90%] lg:max-w-[85%] ${msg.role === 'user' ? 'bg-gray-200 text-gray-800 shadow-xl border border-white/10' : 'bg-white border border-[#0a0a0f]/5 shadow-sm'} rounded-[20px] lg:rounded-[24px] overflow-hidden`}>
                        <div className="p-4 lg:p-6">
                            <div className={`font-['DM_Mono'] text-[8px] lg:text-[9px] uppercase tracking-[0.2em] mb-3 lg:mb-4 opacity-40 flex items-center gap-2 ${msg.role === 'user' ? 'text-[#ff3c00]' : ''}`}>
                                <div className={`w-1 h-1 rounded-full ${msg.role === 'user' ? 'bg-[#ff3c00]' : 'bg-[#0a0a0f]/40'}`} />
                                {msg.role === 'user' ? 'Integrator' : 'Architect Unit'}
                            </div>
                            <div className="text-[0.9rem] lg:text-[0.95rem] prose prose-sm max-w-none prose-neutral prose-headings:font-['Syne'] prose-headings:font-bold prose-pre:bg-[#0a0a0f] prose-pre:border prose-pre:border-white/5 prose-a:text-[#ff3c00]">
                                <ReactMarkdown
                                    remarkPlugins={[remarkGfm]}
                                    rehypePlugins={[rehypeHighlight]}
                                    components={{
                                        p: ({ node, ...props }) => <p className="mb-4 last:mb-0 leading-[1.6]" {...props} />,
                                        ul: ({ node, ...props }) => <ul className="list-disc ml-4 mb-4" {...props} />,
                                        ol: ({ node, ...props }) => <ol className="list-decimal ml-4 mb-4" {...props} />,
                                        code: ({ node, ...props }) => (
                                            <code className={`${props.className?.includes('hljs') ? '' : 'bg-[#0a0a0f]/5 px-1.5 py-0.5 rounded text-[0.8rem] lg:text-[0.85rem]'} font-['DM_Mono']`} {...props} />
                                        ),
                                        pre: ({ node, ...props }) => (
                                            <pre className="bg-[#0a0a0f] text-[#f5f3ee] rounded-xl p-4 lg:p-5 my-4 lg:my-6 overflow-x-auto font-['DM_Mono'] text-[0.75rem] lg:text-[0.8rem] border border-white/5 shadow-2xl" {...props} />
                                        ),
                                        a: ({ node, ...props }) => <a className="text-[#ff3c00] underline decoration-[#ff3c00]/30 underline-offset-4 hover:decoration-[#ff3c00] transition-all" {...props} />,
                                        h1: ({ node, ...props }) => <h1 className="text-xl lg:text-2xl font-bold mb-4 lg:mb-6 mt-2" {...props} />,
                                        h2: ({ node, ...props }) => <h2 className="text-lg lg:text-xl font-bold mb-3 lg:mb-5 mt-2" {...props} />,
                                        h3: ({ node, ...props }) => <h3 className="text-base lg:text-lg font-bold mb-2 lg:mb-4 mt-2" {...props} />,
                                        strong: ({ node, ...props }) => <strong className="font-bold text-inherit" {...props} />,
                                    }}
                                >
                                    {msg.content}
                                </ReactMarkdown>
                            </div>
                            <div className="font-['DM_Mono'] text-[8px] lg:text-[9px] mt-4 lg:mt-6 opacity-30 text-right uppercase tracking-tighter">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {isLoading && messages.length > 0 && (
                <div className="flex justify-start animate-in fade-in duration-500">
                    <div className="bg-white border border-[#0a0a0f]/5 rounded-[20px] lg:rounded-[24px] p-4 lg:p-6 shadow-sm">
                        <div className="flex gap-2">
                            <div className="w-1.5 h-1.5 bg-[#0a0a0f]/30 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-1.5 h-1.5 bg-[#0a0a0f]/30 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-1.5 h-1.5 bg-[#0a0a0f]/30 rounded-full animate-bounce"></div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
