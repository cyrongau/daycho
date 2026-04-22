import React, { useState, useEffect } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { getMusicTrivia } from '../../services/geminiService';
import RhythmGame from './music/RhythmGame';

interface MusicModuleProps {
    onBack: () => void;
}

const MusicModule: React.FC<MusicModuleProps> = ({ onBack }) => {
    const [musicFact, setMusicFact] = useState('');
    const [showGame, setShowGame] = useState(false);

    useEffect(() => {
        getMusicTrivia().then(setMusicFact);
    }, []);

    return (
        <div className="py-10">
            {showGame && <RhythmGame onClose={() => setShowGame(false)} />}

            <SubjectHeader title="Music Hall" icon="music_note" color="bg-emerald-500" onBack={onBack} />
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="bg-white rounded-[3rem] p-12 shadow-2xl border-b-8 border-emerald-100 flex flex-col md:flex-row items-center gap-12">
                    <div className="size-48 bg-emerald-500 rounded-full flex items-center justify-center shadow-2xl animate-bubble">
                        <span className="material-symbols-outlined text-white text-[8rem]">music_note</span>
                    </div>
                    <div className="flex-1 space-y-6 text-center md:text-left">
                        <h3 className="text-4xl font-black text-slate-800 leading-tight">Can you hear the beat?</h3>
                        <p className="text-xl text-slate-600 font-medium italic">"{musicFact || 'Listening to the wind for some trivia...'}"</p>
                        <div className="flex gap-4 justify-center md:justify-start">
                            <button
                                onClick={() => setShowGame(true)}
                                className="bg-emerald-500 text-white px-8 py-4 rounded-2xl font-black text-xl shadow-lg hover:scale-105 transition-transform"
                            >
                                Start Rhythm Quiz
                            </button>
                            <button className="bg-slate-100 p-4 rounded-2xl">
                                <span className="material-symbols-outlined text-4xl">headphones</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MusicModule;
