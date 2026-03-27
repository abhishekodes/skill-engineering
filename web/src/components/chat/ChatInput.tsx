import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
    isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ value, onChange, onSend, isLoading }) => {
    return (
        <div className="w-full max-w-[850px] mx-auto p-4 lg:p-8 absolute bottom-0 left-0 right-0 z-[70]">
            <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff3c00]/5 to-[#0a0a0f]/5 rounded-[16px] lg:rounded-[20px] blur-xl opacity-0 group-focus-within:opacity-100 transition-all duration-500" />
                <Input
                    value={value}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
                    onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && onSend()}
                    placeholder="Consult Architect..."
                    className="bg-white border-[#0a0a0f]/10 rounded-xl lg:rounded-2xl h-14 lg:h-16 pl-6 lg:pl-8 pr-16 lg:pr-20 text-[14px] lg:text-[16px] focus-visible:ring-0 focus-visible:border-[#0a0a0f] transition-all shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] relative z-10"
                />
                <Button
                    onClick={onSend}
                    disabled={!value.trim() || isLoading}
                    className="absolute right-2 top-2 lg:right-3 lg:top-3 h-10 w-10 bg-[#0a0a0f] hover:bg-[#ff3c00] text-white rounded-lg lg:rounded-xl p-0 transition-all active:scale-90 z-20 shadow-lg flex items-center justify-center"
                >
                    <svg width="18" height="18" className="lg:w-5 lg:h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 11L12 6L17 11M12 18V7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Button>
            </div>
            <div className="mt-3 lg:mt-4 text-[8px] lg:text-[9px] text-[#0a0a0f]/40 text-center font-['DM_Mono'] uppercase tracking-[0.2em] lg:tracking-[0.3em]">
                System optimized · Skill Engine v1.0.4
            </div>
        </div>
    );
};
