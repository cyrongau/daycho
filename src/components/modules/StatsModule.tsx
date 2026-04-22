import React, { useEffect, useState } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { UserProfile, ModuleType } from '../../types';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import { apiService } from '../../services/apiService';

interface StatsModuleProps {
    user: UserProfile;
    onBack: () => void;
    setActiveModule: (m: ModuleType) => void;
}

const StatsModule: React.FC<StatsModuleProps> = ({ user, onBack, setActiveModule }) => {
    const [history, setHistory] = useState<any[]>([]);

    useEffect(() => {
        if (!user.id.startsWith('demo-')) {
            apiService.getRecentActivity().then(logs => {
                if (logs && logs.length > 0) setHistory(logs);
                else setFallbackHistory();
            }).catch(err => {
                console.error('Failed to load activity:', err);
                setFallbackHistory();
            });
        } else {
            setFallbackHistory();
        }
    }, [user]);

    const setFallbackHistory = () => {
        setHistory([
            { created_at: 'Today', event: 'Mastered "Triangles"', icon: 'architecture', points: 25 },
            { created_at: 'Yesterday', event: 'Read "David and Goliath"', icon: 'church', points: 15 },
            { created_at: 'Monday', event: 'Drew a Masterpiece', icon: 'palette', points: 20 },
            { created_at: 'Sunday', event: 'Life Hero Gold!', icon: 'psychology', points: 50 },
        ]);
    };

    const radarData = [
        { subject: 'Math', A: user.skills.math },
        { subject: 'Lang', A: user.skills.language },
        { subject: 'Art', A: user.skills.art },
        { subject: 'Bible', A: user.skills.bible },
        { subject: 'Music', A: user.skills.music },
        { subject: 'Life', A: user.skills.lifeSkills },
    ];

    const formatDate = (dateStr: string) => {
        if (dateStr.includes('day')) return dateStr;
        return new Date(dateStr).toLocaleDateString();
    };

    return (
        <div className="py-10 max-w-6xl mx-auto space-y-10">
            <SubjectHeader title="My Progress" icon="insights" color="bg-emerald-500" onBack={onBack} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-black mb-10 flex items-center gap-2">
                            <span className="material-symbols-outlined text-emerald-500">analytics</span>
                            Skill Development
                        </h3>
                        <div className="h-[400px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 14, fontWeight: 700 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} axisLine={false} tick={false} />
                                    <Radar name="Skills" dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.6} dot={{ r: 4, fill: '#fff', stroke: '#10b981', strokeWidth: 2 }} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-2xl font-black">History Timeline</h3>
                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Activity</span>
                        </div>
                        <div className="space-y-6">
                            {history.map((log, i) => (
                                <div key={i} className="flex items-center gap-6 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                                    <div className="size-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center">
                                        <span className="material-symbols-outlined text-2xl">{log.icon || 'star'}</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-black text-slate-800">{log.event}</p>
                                        <p className="text-xs text-slate-400 font-bold uppercase">{formatDate(log.created_at)}</p>
                                    </div>
                                    <span className="font-black text-emerald-600">+{log.points}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-indigo-600 p-8 rounded-[3rem] text-white shadow-xl shadow-indigo-200">
                        <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined">military_tech</span>
                            Next Badge Goal
                        </h3>
                        <div className="bg-white/10 p-6 rounded-[2rem] border border-white/20 mb-6 text-center">
                            <div className="size-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bubble">
                                <span className="material-symbols-outlined text-white text-4xl">emoji_events</span>
                            </div>
                            <h4 className="font-black text-lg">Math Wizard II</h4>
                            <p className="text-xs text-indigo-200 font-medium">Points needed: 150</p>
                        </div>
                        <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-2">
                            <div className="h-full bg-white transition-all duration-1000" style={{ width: '65%' }} />
                        </div>
                        <p className="text-center text-[10px] font-black uppercase tracking-widest opacity-60">65% Progress</p>
                    </div>

                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100">
                        <h3 className="text-xl font-black mb-6">Hall of Fame</h3>
                        <div className="space-y-4">
                            {[
                                { name: 'Noah', pos: 1, stars: '4.2k', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40' },
                                { name: 'Mia', pos: 2, stars: '3.8k', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKoZqV3f98GEwmx5EC0KLOGmXH0rwDxF7WRPuZgxUHXzRv-CgaQqdyCeDq2iR2vka03XdyMknWqGWhdfEs2F093oyZ6frB8d3jE02tHOR4poT7lnP-G5uW8ml4SkJrI3rBN-eGI5ajs8Og_460IwgAOQoRj820QqZ-1RqE-3lA_1UVF4rW3UaCC2i6lV90seaaI0Ie7v5FJE92UtHGXWhigm2YNfuL2ly8nOryyn8cXoCuvGbEP2RDyk_2tCEeISIiITYIyHjxABc' },
                                { name: 'You', pos: 3, stars: user.stars, avatar: user.avatar, active: true },
                            ].map((entry, i) => (
                                <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl ${entry.active ? 'bg-emerald-50 border-2 border-emerald-100' : ''}`}>
                                    <span className={`w-6 font-black ${entry.pos === 1 ? 'text-yellow-500' : 'text-slate-300'}`}>#{entry.pos}</span>
                                    <img src={entry.avatar} className="size-10 rounded-full border shadow-sm" alt={entry.name} />
                                    <span className="flex-1 font-black text-sm">{entry.name}</span>
                                    <span className="text-xs font-black text-slate-400">{entry.stars}</span>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => setActiveModule('BADGES')} className="w-full mt-6 py-3 bg-slate-50 text-slate-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-100 transition-all">View Leaderboard</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsModule;
