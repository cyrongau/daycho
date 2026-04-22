import React, { useState, useEffect } from 'react';
import { dbService } from '../../../services/dbService';
import { useAuth } from '../../../contexts/AuthProvider';

interface VotingBoothProps {
    competitionId: string;
    onClose: () => void;
}

const VotingBooth: React.FC<VotingBoothProps> = ({ competitionId, onClose }) => {
    const { user } = useAuth();
    const [contestants, setContestants] = useState<any[]>([]);
    const [votedIds, setVotedIds] = useState<Set<string>>(new Set());

    useEffect(() => {
        loadContestants();
    }, [competitionId]);

    const loadContestants = async () => {
        const data = await dbService.getContestants(competitionId);
        setContestants(data);
    };

    const handleVote = async (contestantId: string) => {
        if (!user || votedIds.has(contestantId)) return;

        // Optimistic update
        setVotedIds(prev => new Set(prev).add(contestantId));

        try {
            await dbService.voteForContestant(user.id, contestantId, 1);
        } catch (e) {
            console.error(e);
            // Revert if failed
            setVotedIds(prev => {
                const next = new Set(prev);
                next.delete(contestantId);
                return next;
            });
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900 overflow-y-auto">
            <div className="max-w-7xl mx-auto p-6 md:p-12 space-y-12">

                {/* Header */}
                <div className="flex justify-between items-center sticky top-0 bg-slate-900/95 backdrop-blur z-40 py-4 border-b border-slate-800">
                    <div>
                        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                            VOTE FOR THE BEST!
                        </h2>
                        <p className="text-slate-400 font-bold">Season 1: Gospel Singing • Round 1</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="bg-slate-800 text-white p-4 rounded-full hover:bg-slate-700 transition-colors"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {contestants.map((c) => (
                        <div key={c.id} className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl group">
                            {/* Video Placeholder */}
                            <div className="aspect-video bg-black relative">
                                <video
                                    src={c.video_url}
                                    controls
                                    className="w-full h-full object-cover"
                                    poster="https://images.unsplash.com/photo-1516280440614-6697288d5d38?w=500" // Generic mic image
                                />
                                <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-full text-white text-xs font-bold backdrop-blur-md">
                                    Contestant #{c.id.split('-')[1]}
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="flex items-center gap-4">
                                    <img src={c.profile?.avatar} className="size-12 rounded-full border-2 border-slate-600" alt="Avatar" />
                                    <div>
                                        <h3 className="font-bold text-white text-lg">{c.profile?.name}</h3>
                                        <p className="text-xs font-bold text-slate-500 uppercase">Age 9 • Nairobi</p>
                                    </div>
                                    <div className="ml-auto text-center">
                                        <span className="block text-2xl font-black text-yellow-500">{c.votes + (votedIds.has(c.id) ? 1 : 0)}</span>
                                        <span className="text-[10px] uppercase font-bold text-slate-500">Votes</span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleVote(c.id)}
                                    disabled={votedIds.has(c.id)}
                                    className={`w-full py-4 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 ${votedIds.has(c.id)
                                        ? 'bg-green-500 text-white cursor-default'
                                        : 'bg-purple-600 text-white hover:bg-purple-500 hover:scale-[1.02] active:scale-95 shadow-lg shadow-purple-900/50'
                                        }`}
                                >
                                    <span className="material-symbols-outlined fill-1">
                                        {votedIds.has(c.id) ? 'check_circle' : 'thumb_up'}
                                    </span>
                                    {votedIds.has(c.id) ? 'Voted!' : 'Vote This Star'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VotingBooth;
