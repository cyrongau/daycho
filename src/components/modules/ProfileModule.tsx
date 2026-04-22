import React, { useState } from 'react';
import { UserProfile, ModuleType } from '../../types';
import { dbService } from '../../services/dbService';
import AvatarCreator from './profile/AvatarCreator';
import SubjectHeader from '../common/SubjectHeader';
import SettingsModal from './profile/SettingsModal';

interface ProfileModuleProps {
    user: UserProfile;
    onBack: () => void;
    setActiveModule: (m: ModuleType) => void;
}

const ProfileModule: React.FC<ProfileModuleProps> = ({ user, onBack, setActiveModule }) => {
    const [showSettings, setShowSettings] = useState(false);
    const [showAvatarCreator, setShowAvatarCreator] = useState(false);

    // In a real app, we'd update context/user state here. For DB persistence:
    const handleAvatarUpdate = async (newUrl: string) => {
        if (!user.id.startsWith('demo-')) {
            await dbService.updateProfile(user.id, { avatar: newUrl });
            // Ideally we'd trigger a reload of global user state here. 
            // For now, prompt refresh or optimistic update if we had setProfile.
            window.location.reload(); // Brute force refresh for this prototype phase
        } else {
            alert("Avatar updated (Demo mode only - won't persist)");
        }
        setShowAvatarCreator(false);
    };

    return (
        <div className="py-10 max-w-4xl mx-auto font-lufga">
            {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
            {showAvatarCreator && (
                <AvatarCreator
                    user={user}
                    onSave={handleAvatarUpdate}
                    onCancel={() => setShowAvatarCreator(false)}
                />
            )}
            <SubjectHeader title="My Profile" icon="account_circle" color="bg-indigo-600" onBack={onBack} />

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 flex flex-col items-center gap-6 mt-10 relative">
                <button
                    onClick={() => setShowSettings(true)}
                    className="absolute top-10 right-10 p-3 bg-slate-50 rounded-full hover:bg-slate-100 text-slate-400 hover:text-indigo-600 transition-colors"
                >
                    <span className="material-symbols-outlined">settings</span>
                </button>

                <div className="relative group">
                    <img src={user.avatar} className="size-40 rounded-full border-4 border-slate-100 shadow-xl" alt="Profile" />
                    <button
                        onClick={() => setShowAvatarCreator(true)}
                        className="absolute bottom-0 right-0 bg-indigo-600 text-white p-3 rounded-full hover:scale-110 transition-transform shadow-lg border-4 border-white"
                    >
                        <span className="material-symbols-outlined">edit</span>
                    </button>
                </div>

                <div className="text-center">
                    <h2 className="text-3xl font-black text-slate-800">{user.name}</h2>
                    <p className="font-bold text-slate-400 uppercase tracking-widest">{user.role} • {user.tier}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="space-y-10">
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border-b-8 border-slate-100 flex flex-col items-center text-center">
                        <div className="bg-emerald-100 text-emerald-700 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest">
                            {user.tier} Explorer
                        </div>
                        <div className="w-full h-px bg-slate-100 my-10" />
                        <div className="flex flex-col gap-4 w-full">
                            <button className="bg-slate-50 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-100 transition-all">
                                <span className="material-symbols-outlined">photo_camera</span> Change Avatar
                            </button>
                            <button className="bg-slate-50 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-100 transition-all">
                                <span className="material-symbols-outlined">edit</span> Update Name
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">family_restroom</span>
                            My Family
                        </h3>
                        <div className="space-y-6">
                            {user.family.map((member, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="size-12 bg-slate-100 rounded-full flex items-center justify-center">
                                        <span className="material-symbols-outlined text-slate-400">person</span>
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-800">{member.name}</p>
                                        <p className="text-xs text-slate-400 font-bold uppercase">{member.relation}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-xl">contact_support</span>
                            <p className="text-[10px] font-bold text-slate-500">Contact parents for app support.</p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
                            <span className="material-symbols-outlined text-orange-500">school</span>
                            Assigned Tutor
                        </h3>
                        <div className="flex flex-col md:flex-row items-center gap-10">
                            <img src={user.tutor.avatar} className="size-40 rounded-[2.5rem] shadow-2xl object-cover" alt={user.tutor.name} />
                            <div className="flex-1 space-y-4 text-center md:text-left">
                                <h4 className="text-3xl font-black">{user.tutor.name}</h4>
                                <p className="text-xl text-slate-500 font-medium">Specialty: <span className="text-primary font-bold">{user.tutor.specialty}</span></p>
                                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                                    <button onClick={() => setActiveModule('LIVE_SESSION')} className="bg-primary text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-primary/20">Talk to Tutor</button>
                                    <button className="bg-slate-100 text-slate-600 px-8 py-3 rounded-2xl font-black">Send Message</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                        <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
                            <span className="material-symbols-outlined text-indigo-500">groups_2</span>
                            Registered Groups
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {user.groups.map(group => (
                                <div key={group.id} className="p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100 hover:border-indigo-100 transition-all cursor-pointer">
                                    <h4 className="text-xl font-black text-indigo-600 mb-2">{group.name}</h4>
                                    <p className="text-sm font-bold text-slate-500 mb-4">Subject: {group.subject}</p>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-black uppercase text-slate-300 tracking-widest">Lead By:</span>
                                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{group.tutorName}</span>
                                    </div>
                                </div>
                            ))}
                            <div className="p-6 border-4 border-dashed border-slate-100 rounded-[2rem] flex flex-col items-center justify-center gap-2 opacity-40 hover:opacity-100 transition-all cursor-pointer">
                                <span className="material-symbols-outlined text-4xl">add_circle</span>
                                <p className="font-black text-xs uppercase tracking-widest">Find New Group</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center gap-10">
                        <div className="flex-1 space-y-4">
                            <h3 className="text-3xl font-black">Ecosystem Stats</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <p className="text-4xl font-black text-primary">{user.streak}</p>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Day Streak</p>
                                </div>
                                <div>
                                    <p className="text-4xl font-black text-yellow-500">{user.stars}</p>
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Stars</p>
                                </div>
                            </div>
                        </div>
                        <button onClick={() => setActiveModule('STATS')} className="bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black text-xl hover:scale-105 transition-all">My Full Stats</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileModule;
