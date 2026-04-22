import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isParent = location.pathname.startsWith('/parent');

    const tabs = isParent ? [
        { id: '/parent', icon: 'dashboard', label: 'Overview' },
        { id: '/parent/profiles', icon: 'face', label: 'Profiles' },
        { id: '/parent/assignments', icon: 'checklist', label: 'Tasks' },
        { id: '/parent/screen-time', icon: 'timer', label: 'Time' },
        { id: '/parent/reports', icon: 'bar_chart', label: 'Reports' },
    ] : [
        { id: '/kid', icon: 'home', label: 'Home' },
        { id: '/kid/tasks', icon: 'task_alt', label: 'Missions' },
        { id: '/kid/social', icon: 'groups', label: 'Squad' },
        { id: '/kid/profile', icon: 'person', label: 'Me' },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe pt-2 px-6 z-50 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)] md:hidden">
            {tabs.map(tab => {
                const isActive = location.pathname === tab.id;
                return (
                    <button
                        key={tab.id}
                        onClick={() => navigate(tab.id)}
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${isActive ? 'text-primary' : 'text-slate-400'}`}
                    >
                        <span className={`material-symbols-outlined text-2xl ${isActive ? 'fill-1' : ''}`}>
                            {tab.icon}
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-wide">
                            {tab.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default BottomNav;
