import React, { useState } from 'react';
import { dbService } from '../../../services/dbService';
import { useAuth } from '../../../contexts/AuthProvider';

interface BibleReaderProps {
    onClose: () => void;
}

const BibleReader: React.FC<BibleReaderProps> = ({ onClose }) => {
    const { user } = useAuth();
    const [currentVerse, setCurrentVerse] = useState({
        ref: 'Psalm 23:1',
        text: 'The Lord is my shepherd, I lack nothing.',
        chapter: 'Psalm 23'
    });
    const [saved, setSaved] = useState(false);

    const handleSave = async () => {
        if (!user) return;
        try {
            await dbService.saveVerse(user.id, currentVerse.ref, currentVerse.text);
            setSaved(true);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto animate-in slide-in-from-bottom-10">
            <div className="max-w-4xl mx-auto min-h-screen flex flex-col">
                {/* Header */}
                <div className="p-6 flex justify-between items-center sticky top-0 bg-white/95 backdrop-blur z-10 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                            <span className="material-symbols-outlined text-3xl text-slate-400">arrow_back</span>
                        </button>
                        <div>
                            <h2 className="text-2xl font-black text-slate-800">{currentVerse.chapter}</h2>
                            <p className="text-sm font-bold text-slate-400">Daily Reading</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            disabled={saved}
                            className={`px-4 py-2 rounded-xl font-bold text-sm transition-colors flex items-center gap-2 ${saved ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                            <span className="material-symbols-outlined text-lg">{saved ? 'bookmark' : 'bookmark_border'}</span>
                            {saved ? 'Saved' : 'Save'}
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 md:p-10">
                    <div className="max-w-2xl mx-auto space-y-8">
                        <div className="bg-orange-50 p-8 rounded-[2rem] border-2 border-orange-100">
                            <span className="text-6xl text-orange-200 font-serif absolute -mt-4 -ml-4">"</span>
                            <p className="text-3xl md:text-4xl font-serif text-slate-800 leading-relaxed relative z-10">
                                {currentVerse.text}
                            </p>
                            <p className="text-right mt-6 font-black text-orange-400 text-lg uppercase tracking-wide">
                                — {currentVerse.ref}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="p-4 rounded-2xl bg-slate-50 border-2 border-slate-100 font-bold text-slate-500 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors">
                                Previous
                            </button>
                            <button className="p-4 rounded-2xl bg-blue-500 text-white font-bold shadow-lg shadow-blue-200 hover:scale-[1.02] transition-transform">
                                Next Verse
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BibleReader;
