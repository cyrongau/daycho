import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthProvider';
import ParentReport from './ParentReport';
import TutorMarketplace from './TutorMarketplace';
import TaskAssigner from './TaskAssigner';

const ParentOverview: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [children, setChildren] = useState<any[]>([]);
    const [showReport, setShowReport] = useState<string | null>(null);
    const [view, setView] = useState<'OVERVIEW' | 'TUTORS' | 'ASSIGN_TASK'>('OVERVIEW');

    useEffect(() => {
        if (user) loadFamily();
    }, [user]);

    const loadFamily = async () => {
        try {
            const data = await apiService.getFamily();
            setChildren(data || []);
        } catch (error) {
            console.error('Failed to load family:', error);
        }
    };

    if (view === 'TUTORS') {
        return <TutorMarketplace onBack={() => setView('OVERVIEW')} />;
    }

    if (view === 'ASSIGN_TASK') {
        return <TaskAssigner childrenList={children} onBack={() => setView('OVERVIEW')} />;
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
            {showReport && (
                <ParentReport childId={showReport} onClose={() => setShowReport(null)} />
            )}

            <header className="mb-10">
                <h1 className="text-4xl font-black text-slate-800">Family Overview</h1>
                <p className="text-slate-500 mt-2 font-medium">Monitoring your children's progress and educational health.</p>
            </header>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Main Stats Area */}
                <div className="xl:col-span-2 space-y-8">

                    {/* Action Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* AI Insight Card */}
                        <div className="bg-indigo-600 text-white p-6 rounded-[2rem] shadow-xl shadow-indigo-200 col-span-1 md:col-span-2 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className="p-3 bg-white/20 rounded-2xl">
                                    <span className="material-symbols-outlined text-2xl">smart_toy</span>
                                </div>
                                <span className="bg-green-400/20 text-green-300 text-xs font-black px-3 py-1 rounded-full">+12% vs last week</span>
                            </div>
                            <h3 className="text-3xl font-black mb-1 relative z-10">AI Insight</h3>
                            <p className="text-indigo-200 text-sm font-medium mb-6 relative z-10">{children.length > 0 ? `${children[0].name} has showing improvement.` : 'AI is analyzing learning patterns...'}</p>
                            <button
                                onClick={() => children.length > 0 && setShowReport(children[0].id)}
                                className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-black text-sm hover:bg-indigo-50 transition-colors shadow-lg relative z-10"
                            >
                                View Detailed Report
                            </button>
                        </div>

                        {/* Tutor Card */}
                        <div
                            onClick={() => setView('TUTORS')}
                            className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-slate-100 group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-fuchsia-50 text-fuchsia-500 rounded-2xl group-hover:bg-fuchsia-500 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-2xl">school</span>
                                </div>
                                <span className="bg-green-100 text-green-600 text-[10px] font-black px-2 py-1 rounded-full">ONLINE</span>
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-1">Tutors</h3>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Book a session</p>
                        </div>

                        {/* Task Card */}
                        <div
                            onClick={() => setView('ASSIGN_TASK')}
                            className="bg-white p-6 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-slate-100 group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl group-hover:bg-orange-500 group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-2xl">task_alt</span>
                                </div>
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-1">Tasks</h3>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Assign Chores</p>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Children List */}
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 h-fit">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-2 text-slate-800">
                        <span className="material-symbols-outlined text-pink-500">face</span>
                        Children
                    </h3>
                    <div className="space-y-6">
                        {children.length === 0 ? (
                            <p className="text-slate-400 italic">No children linked yet.</p>
                        ) : children.map((kid, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="relative">
                                        <img src={kid.avatar || `https://ui-avatars.com/api/?name=${kid.name}&background=random`} className="size-12 rounded-full border-2 border-white shadow-md group-hover:scale-110 transition-transform" alt={kid.name} />
                                        <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-yellow-900 text-[8px] font-black px-1.5 py-0.5 rounded-full border border-white">
                                            TIER 1
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-black text-slate-800">{kid.name}</span>
                                            <span className="text-slate-400 text-xs font-bold">1200 XP</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500" style={{ width: `60%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-8 border-2 border-dashed border-slate-200 text-slate-400 py-3 rounded-xl font-bold hover:border-slate-300 hover:text-slate-500 transition-colors flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined">add</span>
                        Add Child
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ParentOverview;
