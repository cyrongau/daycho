import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LessonPlanner from './LessonPlanner';

const TutorOverview: React.FC = () => {
    const navigate = useNavigate();
    const [showPlanner, setShowPlanner] = useState(false);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
            {showPlanner && <LessonPlanner onClose={() => setShowPlanner(false)} />}

            <header className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-4xl font-black text-slate-800">Tutor Dashboard</h1>
                    <p className="text-slate-500 mt-2 font-medium">Manage your sessions and students efficiently.</p>
                </div>
                <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-full shadow-sm border border-slate-100">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" className="size-10 rounded-full bg-indigo-50" alt="Prof" />
                    <div className="text-right hidden md:block">
                        <p className="text-xs font-black text-slate-800">Mr. Anderson</p>
                        <p className="text-[10px] font-bold text-green-500 uppercase">Online</p>
                    </div>
                </div>
            </header>

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">

                {/* Header Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 rounded-[2rem] shadow-xl shadow-indigo-200">
                        <div className="flex justify-between items-start mb-6">
                            <div className="bg-white/20 p-3 rounded-2xl">
                                <span className="material-symbols-outlined text-2xl">auto_fix_high</span>
                            </div>
                            <span className="bg-green-400 text-green-900 text-xs font-black px-3 py-1 rounded-full">New Tool</span>
                        </div>
                        <h3 className="text-2xl font-black mb-2">AI Lesson Planner</h3>
                        <p className="text-indigo-100 text-sm font-medium mb-6 leading-relaxed">Instantly generate structured lesson plans tailored to your student's level.</p>
                        <button
                            onClick={() => setShowPlanner(true)}
                            className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors w-full flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">add_circle</span>
                            Create New Plan
                        </button>
                    </div>

                    {[
                        { title: 'Upcoming Sessions', value: '3', icon: 'calendar_today', color: 'text-blue-500', bg: 'bg-blue-50' },
                        { title: 'Students', value: '12', icon: 'groups', color: 'text-orange-500', bg: 'bg-orange-50' }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between">
                            <div className="flex items-start justify-between">
                                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                                    <span className="material-symbols-outlined text-2xl">{stat.icon}</span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-3xl font-black text-slate-800 mb-1">{stat.value}</h3>
                                <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{stat.title}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                        <h3 className="text-xl font-black text-slate-800 mb-6">Today's Schedule</h3>
                        <div className="space-y-4">
                            {[
                                { time: '09:00 AM', student: 'Noah', subject: 'Math: Fractions', status: 'Upcoming' },
                                { time: '11:30 AM', student: 'Mia', subject: 'Reading Comp.', status: 'Pending' },
                                { time: '02:00 PM', student: 'Liam', subject: 'Science', status: 'Confirmed' }
                            ].map((session, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors border-b border-slate-50 last:border-0">
                                    <div className="font-black text-slate-400 w-20">{session.time}</div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-slate-800">{session.subject}</h4>
                                        <p className="text-xs text-slate-500">Student: {session.student}</p>
                                    </div>
                                    <span className="text-xs font-black px-3 py-1 bg-slate-100 text-slate-500 rounded-lg uppercase">{session.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                            <h3 className="text-xl font-black text-slate-800 mb-6">Quick Actions</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <button className="p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex flex-col items-center gap-2 text-center">
                                    <span className="material-symbols-outlined text-3xl">assignment_add</span>
                                    <span className="text-xs font-black">Assign HW</span>
                                </button>
                                <button className="p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex flex-col items-center gap-2 text-center">
                                    <span className="material-symbols-outlined text-3xl">chat</span>
                                    <span className="text-xs font-black">Message</span>
                                </button>
                                <button className="p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex flex-col items-center gap-2 text-center">
                                    <span className="material-symbols-outlined text-3xl">video_call</span>
                                    <span className="text-xs font-black">Call</span>
                                </button>
                                <button className="p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex flex-col items-center gap-2 text-center">
                                    <span className="material-symbols-outlined text-3xl">folder_shared</span>
                                    <span className="text-xs font-black">Resources</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TutorOverview;
