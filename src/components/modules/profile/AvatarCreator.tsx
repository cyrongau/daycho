import React, { useState } from 'react';
import { CreativeAgent } from '../../../services/ai/creativeAgent';
import { UserProfile } from '../../../types';

interface AvatarCreatorProps {
    user: UserProfile;
    onSave: (avatarUrl: string) => void;
    onCancel: () => void;
}

const AvatarCreator: React.FC<AvatarCreatorProps> = ({ user, onSave, onCancel }) => {
    const [prompt, setPrompt] = useState('');
    const [generatedAvatar, setGeneratedAvatar] = useState('');
    const [loading, setLoading] = useState(false);

    const handleGenerate = async () => {
        setLoading(true);
        // Note: CreativeAgent in real generic implementation would output a text prompt for an image gen model
        // For this prototype, we'll ask CreativeAgent for a description, and then use a dicebear URL with a seed for "generation".

        // Simulating the "AI Agent" flow:
        // 1. User description -> "I want a cool robot with sunglasses"
        // 2. We use that string as seed for now since we don't have DALL-E connected.

        // Wait for effect
        setTimeout(() => {
            const seed = prompt.replace(/\s+/g, '-').toLowerCase() || user.name;
            const url = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
            // Or 'bottts' for robots, 'fun-emoji' etc. I'll stick to 'avataaars' or 'notionists'.

            setGeneratedAvatar(url);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[3rem] p-8 max-w-lg w-full space-y-6 relative animate-in zoom-in-95">
                <button onClick={onCancel} className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100">
                    <span className="material-symbols-outlined">close</span>
                </button>

                <h2 className="text-3xl font-black text-center text-slate-800">New Look!</h2>

                <div className="flex justify-center">
                    <div className="size-48 bg-slate-100 rounded-full border-8 border-slate-50 shadow-inner flex items-center justify-center overflow-hidden">
                        {loading ? (
                            <div className="size-12 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin" />
                        ) : generatedAvatar ? (
                            <img src={generatedAvatar} alt="Generated" className="w-full h-full object-cover" />
                        ) : (
                            <span className="material-symbols-outlined text-6xl text-slate-300">account_circle</span>
                        )}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-2 ml-4">Describe your style</label>
                    <div className="flex gap-2">
                        <input
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g. Cool sunglasses and a hat"
                            className="flex-1 bg-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
                        />
                        <button
                            onClick={handleGenerate}
                            disabled={loading || !prompt}
                            className="bg-indigo-600 text-white rounded-2xl px-6 font-black shadow-lg shadow-indigo-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                        >
                            <span className="material-symbols-outlined">magic_button</span>
                        </button>
                    </div>
                </div>

                {generatedAvatar && (
                    <button
                        onClick={() => onSave(generatedAvatar)}
                        className="w-full bg-green-500 text-white py-4 rounded-2xl font-black text-xl shadow-lg shadow-green-200 hover:scale-105 transition-transform"
                    >
                        Keep This Look!
                    </button>
                )}
            </div>
        </div>
    );
};

export default AvatarCreator;
