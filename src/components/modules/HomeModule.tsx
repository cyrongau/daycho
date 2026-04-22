import React from 'react';
import { UserProfile, ModuleType } from '../../types';

interface HomeModuleProps {
    user: UserProfile;
    setActiveModule: (m: ModuleType) => void;
}

const HomeModule: React.FC<HomeModuleProps> = ({ user, setActiveModule }) => {
    return (
        <div className="py-8 space-y-12 animate-in fade-in duration-700">
            <header className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 shadow-2xl border-b-8 border-slate-100">
                <div className="relative group cursor-pointer" onClick={() => setActiveModule('PROFILE')}>
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary to-purple-500 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />
                    <img src={user.avatar} className="relative size-32 rounded-full border-4 border-white shadow-xl" alt="Avatar" />
                    <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-md border-2 border-primary">
                        <span className="material-symbols-outlined text-primary text-xl">edit</span>
                    </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-black mb-4">Let's Play, {user.name}!</h1>
                    <p className="text-xl text-slate-500 font-medium">What amazing things will you learn today?</p>
                    <div className="flex flex-wrap gap-4 mt-6 justify-center md:justify-start">
                        <div className="bg-yellow-50 px-4 py-2 rounded-2xl flex items-center gap-2 border border-yellow-200">
                            <span className="material-symbols-outlined text-yellow-500 fill-1">workspace_premium</span>
                            <span className="font-black text-yellow-700">LVL 4 Explorer</span>
                        </div>
                        <div className="bg-blue-50 px-4 py-2 rounded-2xl flex items-center gap-2 border border-blue-200 cursor-pointer" onClick={() => setActiveModule('STATS')}>
                            <span className="material-symbols-outlined text-blue-500 fill-1">bolt</span>
                            <span className="font-black text-blue-700">{user.streak} Day Streak</span>
                        </div>
                    </div>
                </div>
            </header>

            <section className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { id: 'MATH', label: 'Math Lab', icon: 'calculate', color: 'bg-blue-500', shadow: 'shadow-[0_8px_0_#2563eb]', desc: 'Numbers & Logic' },
                    { id: 'LANGUAGE', label: 'Word Land', icon: 'menu_book', color: 'bg-purple-500', shadow: 'shadow-[0_8px_0_#9333ea]', desc: 'Reading & Stories' },
                    { id: 'ART', label: 'Art Studio', icon: 'palette', color: 'bg-pink-500', shadow: 'shadow-[0_8px_0_#db2777]', desc: 'Draw & Color' },
                    { id: 'BIBLE', label: 'Bible Time', icon: 'church', color: 'bg-amber-500', shadow: 'shadow-[0_8px_0_#d97706]', desc: 'Faith & Stories' },
                    { id: 'MUSIC', label: 'Music Hall', icon: 'music_note', color: 'bg-emerald-500', shadow: 'shadow-[0_8px_0_#059669]', desc: 'Sing & Play' },
                    { id: 'SOCIAL', label: 'My Squad', icon: 'groups', color: 'bg-fuchsia-500', shadow: 'shadow-[0_8px_0_#a21caf]', desc: 'Friends & Groups' },
                    { id: 'TALENT', label: 'Showcase', icon: 'star', color: 'bg-indigo-500', shadow: 'shadow-[0_8px_0_#4338ca]', desc: 'Talent Show' },
                    { id: 'REWARDS', label: 'Prize Shop', icon: 'redeem', color: 'bg-rose-500', shadow: 'shadow-[0_8px_0_#e11d48]', desc: 'Spend your Stars' }
                ].map(s => (
                    <div
                        key={s.id}
                        onClick={() => setActiveModule(s.id as ModuleType)}
                        className={`cursor-pointer ${s.color} ${s.shadow} rounded-[2rem] p-6 flex flex-col items-center gap-4 hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-all group`}
                    >
                        <div className="size-20 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-white text-4xl">{s.icon}</span>
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-black text-white uppercase">{s.label}</h3>
                            <p className="text-white/70 text-[10px] font-bold">{s.desc}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default HomeModule;
