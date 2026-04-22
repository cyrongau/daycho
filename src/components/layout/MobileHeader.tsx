import React from 'react';
import { useAuth } from '../../contexts/AuthProvider';

const MobileHeader: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 px-6 py-4 pt-safe border-b border-slate-100 flex justify-between items-center md:hidden">
            <div className="flex items-center gap-3">
                <img src="/logo.png" className="h-8 w-auto" alt="DayCho" />
                <span className="font-black text-xl text-slate-800 tracking-tight">DayCho</span>
            </div>

            <div className="flex items-center gap-3">
                <div className="bg-yellow-50 px-3 py-1 rounded-full flex items-center gap-1 border border-yellow-200">
                    <span className="material-symbols-outlined text-yellow-500 text-sm fill-1">star</span>
                    <span className="font-black text-yellow-700 text-xs">{user?.stars || 0}</span>
                </div>
                <img src={user?.avatar} className="size-8 rounded-full border border-slate-200" alt="Avatar" />
            </div>
        </div>
    );
};

export default MobileHeader;
