import React, { useState, useEffect } from 'react';
import SubjectHeader from '../../common/SubjectHeader';
import { dbService } from '../../../services/dbService';
import VotingBooth from './VotingBooth';
import AuditionUpload from './AuditionUpload';

interface TalentShowcaseProps {
    onBack: () => void;
}

const TalentShowcase: React.FC<TalentShowcaseProps> = ({ onBack }) => {
    const [competitions, setCompetitions] = useState<any[]>([]);
    const [activeVoteComp, setActiveVoteComp] = useState<string | null>(null);
    const [showAuditionUpload, setShowAuditionUpload] = useState(false);

    useEffect(() => {
        loadCompetitions();
    }, []);

    const loadCompetitions = async () => {
        const data = await dbService.getActiveCompetitions();
        setCompetitions(data);
    };

    return (
        <div className="py-10">
            {activeVoteComp && <VotingBooth competitionId={activeVoteComp} onClose={() => setActiveVoteComp(null)} />}

            <SubjectHeader title="Talent Showcase" icon="star" color="bg-purple-600" onBack={onBack} />

            <div className="max-w-6xl mx-auto space-y-12">

                {/* Hero Banner */}
                <div className="relative bg-black rounded-[3rem] overflow-hidden min-h-[400px] flex items-center shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200"
                        className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-color-dodge"
                        alt="Stage"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-transparent" />

                    <div className="relative z-10 p-12 md:p-24 space-y-8 max-w-2xl">
                        <span className="inline-block bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest animate-pulse">
                            Season 1 Live Now
                        </span>
                        <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">
                            Show Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">God-Given Talent</span>
                        </h2>
                        <p className="text-xl text-purple-200 font-medium">
                            Sing, dance, or play instrumentals! Join the competition or vote for the next Gospel Star.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowAuditionUpload(true)}
                                className="bg-pink-500 text-white px-8 py-4 rounded-2xl font-black text-xl shadow-lg shadow-pink-500/30 hover:scale-105 transition-transform flex items-center gap-2">
                                <span className="material-symbols-outlined">videocam</span>
                                Audition Now
                            </button>
                        </div>
                    </div>
                </div>

                {showAuditionUpload && (
                    <AuditionUpload
                        onClose={() => setShowAuditionUpload(false)}
                        onUploadComplete={() => {
                            // Optionally refresh or show success toast
                            setShowAuditionUpload(false);
                            alert("Audition submitted successfully! Good luck!");
                        }}
                    />
                )}

                {/* Active Competitions */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-3xl text-purple-600">podium</span>
                        <h3 className="text-3xl font-black text-slate-800">Active Stages</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {competitions.map((comp) => (
                            <div key={comp.id} className="bg-white p-2 rounded-[2.5rem] shadow-xl hover:-translate-y-2 transition-transform duration-300">
                                <div className="bg-purple-50 h-48 rounded-[2rem] flex items-center justify-center mb-4 relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-purple-100 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="material-symbols-outlined text-8xl text-purple-200 group-hover:scale-110 transition-transform duration-500 relative z-10">
                                        {comp.category.includes('Singing') ? 'mic' : 'piano'}
                                    </span>
                                    <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-xs font-black text-purple-800 uppercase">
                                        {comp.status}
                                    </div>
                                </div>

                                <div className="px-6 pb-6 space-y-4">
                                    <div>
                                        <h4 className="text-2xl font-black text-slate-800">{comp.category}</h4>
                                        <p className="text-slate-500 font-bold">{comp.season}</p>
                                    </div>

                                    {comp.status === 'VOTING' ? (
                                        <button
                                            onClick={() => setActiveVoteComp(comp.id)}
                                            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-lg shadow-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <span className="material-symbols-outlined text-yellow-400">how_to_vote</span>
                                            Vote Now
                                        </button>
                                    ) : (
                                        <button disabled className="w-full bg-slate-100 text-slate-400 py-4 rounded-2xl font-black text-lg">
                                            Auditions Closed
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Winner's Circle (Mock) */}
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-[3rem] p-12 text-center space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />

                    <h3 className="text-4xl font-black text-yellow-900 relative z-10">Hall of Fame</h3>

                    <div className="flex justify-center gap-8 relative z-10">
                        {[1, 2, 3].map((pos) => (
                            <div key={pos} className={`flex flex-col items-center gap-4 ${pos === 1 ? '-mt-8' : ''}`}>
                                <div className={`rounded-full border-4 border-white shadow-xl relative ${pos === 1 ? 'size-40' : 'size-32'}`}>
                                    <img
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=winner${pos}`}
                                        className="w-full h-full rounded-full bg-white"
                                        alt="Winner"
                                    />
                                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full shadow-lg font-black text-yellow-600 whitespace-nowrap">
                                        {pos === 1 ? '👑 1st Place' : `${pos === 2 ? '🥈' : '🥉'} Place`}
                                    </div>
                                </div>
                                <div className="text-yellow-900 font-bold">
                                    <p className="text-lg">Kid Name</p>
                                    <p className="text-xs opacity-70">Running 100 Votes</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TalentShowcase;
