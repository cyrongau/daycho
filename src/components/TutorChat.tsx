import React, { useState, useRef, useEffect } from 'react';
import { TutorAgent } from '../services/ai/tutorAgent';
import { UserProfile } from '../types';

interface TutorChatProps {
    user: UserProfile;
    isOpen: boolean;
    onClose: () => void;
}

interface Message {
    id: number;
    text: string;
    sender: 'USER' | 'AI';
}

const TutorChat: React.FC<TutorChatProps> = ({ user, isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: `Hi ${user.name}! I'm DayCho Bot. How can I help you learn today?`, sender: 'AI' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const endRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;
        const newMsg: Message = { id: Date.now(), text: input, sender: 'USER' };
        setMessages(prev => [...prev, newMsg]);
        setInput('');
        setLoading(true);

        const response = await TutorAgent.chat(input, { age: user.tier });
        setMessages(prev => [...prev, { id: Date.now() + 1, text: response, sender: 'AI' }]);
        setLoading(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-[2rem] shadow-2xl border-4 border-slate-100 flex flex-col overflow-hidden z-50 animate-in slide-in-from-bottom-10 fade-in">
            {/* Header */}
            <div className="bg-primary p-6 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                    <div className="size-10 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined">smart_toy</span>
                    </div>
                    <div>
                        <h3 className="font-black text-lg">DayCho Tutor</h3>
                        <p className="text-[10px] opacity-80 font-bold uppercase tracking-widest">Always Online</p>
                    </div>
                </div>
                <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-colors">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'USER' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-bold ${msg.sender === 'USER'
                                ? 'bg-primary text-white rounded-br-none'
                                : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-none'
                            }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-slate-100">
                            <div className="flex gap-1">
                                <div className="size-2 bg-slate-300 rounded-full animate-bounce" />
                                <div className="size-2 bg-slate-300 rounded-full animate-bounce delay-100" />
                                <div className="size-2 bg-slate-300 rounded-full animate-bounce delay-200" />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={endRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-100">
                <form
                    className="flex gap-2"
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                >
                    <input
                        className="flex-1 bg-slate-100 rounded-xl px-4 py-3 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="Ask anything..."
                        value={input}
                        onChange={e => setInput(e.target.value)}
                    />
                    <button
                        type="submit"
                        disabled={loading || !input.trim()}
                        className="bg-primary text-white aspect-square rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                    >
                        <span className="material-symbols-outlined">send</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TutorChat;
