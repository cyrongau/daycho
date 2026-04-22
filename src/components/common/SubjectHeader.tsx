import React from 'react';

interface SubjectHeaderProps {
    title: string;
    icon: string;
    color: string;
    onBack: () => void;
}

const SubjectHeader: React.FC<SubjectHeaderProps> = ({ title, icon, color, onBack }) => (
    <div className="flex items-center justify-between mb-8 animate-in slide-in-from-top-4 duration-500">
        <div className="flex items-center gap-4">
            <button onClick={onBack} className="bg-white p-3 rounded-2xl border shadow-sm hover:bg-slate-50 transition-colors">
                <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className={`p-4 rounded-2xl ${color} text-white shadow-lg`}>
                <span className="material-symbols-outlined text-3xl">{icon}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black">{title}</h2>
        </div>
    </div>
);

export default SubjectHeader;
