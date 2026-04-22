import React, { useState, useEffect } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { UserProfile } from '../../types';
import { getLifeSkillsPuzzle } from '../../services/geminiService';

interface LifeSkillsModuleProps {
    user: UserProfile;
    onBack: () => void;
}

const LifeSkillsModule: React.FC<LifeSkillsModuleProps> = ({ user, onBack }) => {
    const [lifeSkillsPuzzle, setLifeSkillsPuzzle] = useState<any>(null);
    const [puzzleFeedback, setPuzzleFeedback] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchNewLifeSkill = async () => {
        setIsLoading(true);
        setPuzzleFeedback(null);
        const p = await getLifeSkillsPuzzle(user.tier);
        setLifeSkillsPuzzle(p);
        setIsLoading(false);
    };

    useEffect(() => {
        fetchNewLifeSkill();
    }, []);

    return (
        <div className="py-10 max-w-4xl mx-auto space-y-10">
            <SubjectHeader title="Life Hero" icon="psychology" color="bg-orange-500" onBack={onBack} />
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-b-8 border-orange-100 space-y-8">
                <div className="flex items-center gap-4">
                    <div className="size-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-500">
                        <span className="material-symbols-outlined text-3xl">lightbulb</span>
                    </div>
                    <div>
                        <h3 className="text-2xl font-black">Daily Challenge</h3>
                        <p className="text-slate-400 font-bold">Use your brain to solve this problem!</p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="h-64 flex flex-col items-center justify-center gap-4 bg-slate-50 rounded-3xl animate-pulse">
                        <span className="material-symbols-outlined text-5xl text-orange-200 animate-spin">cyclone</span>
                        <p className="font-black text-orange-200 uppercase tracking-widest text-xs">Generating Puzzle...</p>
                    </div>
                ) : lifeSkillsPuzzle ? (
                    <div className="space-y-8 animate-in zoom-in-95">
                        <div className="bg-orange-50 p-8 rounded-[2.5rem] border-2 border-orange-100">
                            <p className="text-2xl font-bold text-slate-800 leading-relaxed">{lifeSkillsPuzzle.scenario}</p>
                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            {lifeSkillsPuzzle.options.map((opt: string, i: number) => (
                                <button
                                    key={i}
                                    disabled={!!puzzleFeedback}
                                    onClick={() => {
                                        if (i === lifeSkillsPuzzle.correctIndex) {
                                            setPuzzleFeedback("🎉 Amazing job! That was exactly the right thing to do.");
                                        } else {
                                            setPuzzleFeedback("Not quite, but it's a good guess! Let's think about why the other option might be better.");
                                        }
                                    }}
                                    className={`p-6 rounded-2xl text-left font-black text-lg border-2 transition-all ${puzzleFeedback ? (i === lifeSkillsPuzzle.correctIndex ? 'bg-green-100 border-green-500 text-green-700' : 'bg-slate-50 border-slate-200 opacity-50') : 'bg-white border-slate-100 hover:border-orange-500 hover:bg-orange-50'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="size-8 bg-slate-100 rounded-full flex items-center justify-center text-xs">{String.fromCharCode(65 + i)}</span>
                                        {opt}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {puzzleFeedback && (
                            <div className={`p-8 rounded-[2rem] animate-in slide-in-from-top-4 ${puzzleFeedback.startsWith('🎉') ? 'bg-green-50 border-green-100' : 'bg-blue-50 border-blue-100'} border-2`}>
                                <p className="text-lg font-bold mb-4">{puzzleFeedback}</p>
                                <p className="text-slate-600 font-medium italic mb-6">"{lifeSkillsPuzzle.explanation}"</p>
                                <button onClick={fetchNewLifeSkill} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-black uppercase text-xs tracking-widest">Next Puzzle</button>
                            </div>
                        )}
                    </div>
                ) : null}
            </div>
        </div>
    );
};

export default LifeSkillsModule;
