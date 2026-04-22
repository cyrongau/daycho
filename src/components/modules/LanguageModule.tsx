import React, { useState, useEffect } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { UserProfile } from '../../types';
import { AnalyticsAgent } from '../../services/ai/analyticsAgent';
import { CreativeAgent } from '../../services/ai/creativeAgent';
import { dbService } from '../../services/dbService';

interface LanguageModuleProps {
    user: UserProfile;
    onBack: () => void;
}

const LanguageModule: React.FC<LanguageModuleProps> = ({ user, onBack }) => {
    const [vocab, setVocab] = useState<any>(null);
    const [savedVocab, setSavedVocab] = useState<any[]>([]);
    const [story, setStory] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [wordSaved, setWordSaved] = useState(false);

    useEffect(() => {
        AnalyticsAgent.getVocabularyWord("Nature").then(setVocab);
        loadSavedVocab();
    }, []);

    const loadSavedVocab = async () => {
        if (!user.id.startsWith('demo-')) {
            const words = await dbService.getVocabulary(user.id);
            setSavedVocab(words);
        }
    };

    const saveCurrentWord = async () => {
        if (!vocab || wordSaved) return;
        setWordSaved(true);
        if (!user.id.startsWith('demo-')) {
            await dbService.saveVocabulary(user.id, vocab.word, vocab.definition, vocab.example);
            await dbService.logActivity(user.id, `Learned word: ${vocab.word}`, 'school', 10);
            loadSavedVocab(); // Refresh list
        }
    };

    const fetchNewStory = async () => {
        setIsLoading(true);
        const s = await CreativeAgent.generateStory("A magical forest with talking squirrels", user.tier);
        setStory(s || "Once upon a time...");
        setIsLoading(false);

        // Auto-save story
        if (!user.id.startsWith('demo-') && s) {
            await dbService.saveUserContent(user.id, 'STORY', 'Magical Forest Story', s);
        }
    };

    return (
        <div className="py-10">
            <SubjectHeader title="Word Land" icon="menu_book" color="bg-purple-500" onBack={onBack} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-4 border-slate-50 space-y-8">
                    <div>
                        <h3 className="text-2xl font-black text-slate-800 mb-2">Word of the Day</h3>
                        <p className="text-slate-500 font-medium">Boost your vocabulary!</p>
                    </div>

                    {vocab ? (
                        <div className="bg-purple-50 rounded-3xl p-8 border-2 border-purple-100 animate-in zoom-in-95">
                            <h1 className="text-5xl font-black text-purple-700 mb-4">{vocab.word}</h1>
                            <p className="text-xl font-bold text-slate-700 mb-6 italic">"{vocab.definition}"</p>
                            <div className="bg-white p-6 rounded-2xl border shadow-sm">
                                <p className="text-xs font-black text-purple-400 uppercase tracking-widest mb-2">Example</p>
                                <p className="text-lg font-medium text-slate-600">{vocab.example}</p>
                            </div>
                            <button
                                onClick={saveCurrentWord}
                                disabled={wordSaved}
                                className={`w-full mt-6 py-4 rounded-2xl font-black text-xl shadow-lg transition-all ${wordSaved ? 'bg-green-500 text-white' : 'bg-purple-500 text-white shadow-purple-200'}`}
                            >
                                {wordSaved ? 'Saved to Bank!' : 'I Learned It! (+10 Stars)'}
                            </button>
                        </div>
                    ) : (
                        <div className="h-48 bg-slate-50 animate-pulse rounded-3xl" />
                    )}

                    {savedVocab.length > 0 && (
                        <div className="pt-6 border-t border-slate-100">
                            <h4 className="font-bold text-slate-400 mb-4 text-xs uppercase tracking-wider">My Word Bank ({savedVocab.length})</h4>
                            <div className="flex flex-wrap gap-2">
                                {savedVocab.slice(0, 5).map((v: any) => (
                                    <span key={v.id} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-xs font-bold">{v.word}</span>
                                ))}
                                {savedVocab.length > 5 && <span className="text-xs text-slate-400 self-center">+{savedVocab.length - 5} more</span>}
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-4 border-slate-50 space-y-6 flex flex-col justify-between">
                    <div>
                        <h3 className="text-2xl font-black text-slate-800 mb-2">AI Story Time</h3>
                        <p className="text-slate-500 font-medium">A unique story just for you.</p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl min-h-[200px] flex items-center justify-center relative">
                        {isLoading ? (
                            <div className="flex flex-col items-center gap-4">
                                <div className="size-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
                                <p className="font-bold text-purple-400">Writing your adventure...</p>
                            </div>
                        ) : story ? (
                            <div className="space-y-4">
                                <p className="text-slate-700 leading-relaxed font-medium">{story}</p>
                            </div>
                        ) : (
                            <div className="text-center">
                                <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">auto_awesome</span>
                                <p className="font-bold text-slate-400">Ready to start a story?</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={fetchNewStory}
                        disabled={isLoading}
                        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xl hover:bg-purple-600 transition-all disabled:opacity-50"
                    >
                        Generate Story
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LanguageModule;
