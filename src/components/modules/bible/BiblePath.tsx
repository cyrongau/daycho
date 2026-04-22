import React, { useState, useEffect } from 'react';
import { dbService } from '../../../services/dbService';
import { useAuth } from '../../../contexts/AuthProvider';

interface BiblePathProps {
    onClose: () => void;
}

const BiblePath: React.FC<BiblePathProps> = ({ onClose }) => {
    const { user } = useAuth();
    const [programs, setPrograms] = useState<any[]>([]);

    useEffect(() => {
        loadPrograms();
    }, []);

    const loadPrograms = async () => {
        const data = await dbService.getBiblePrograms();
        // In a real app, we'd also fetch user_programs to show progress status
        setPrograms(data || [
            { id: '1', title: 'The Parables', total_days: 7, difficulty: 'BEGINNER' },
            { id: '2', title: 'Heroes of Faith', total_days: 14, difficulty: 'INTERMEDIATE' }
        ]);
    };

    return (
        <div className="fixed inset-0 z-50 bg-white animate-in slide-in-from-right-10 flex flex-col">
            <div className="p-6 flex items-center gap-4 border-b border-slate-100">
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="text-xl font-black text-slate-800">My Journey</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                <div className="max-w-2xl mx-auto space-y-6">
                    {programs.map((prog) => (
                        <div key={prog.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-6 group hover:border-blue-300 transition-colors cursor-pointer">
                            <div className="size-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                <span className="material-symbols-outlined text-3xl">map</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-black text-slate-800">{prog.title}</h3>
                                <div className="flex items-center gap-3 text-sm font-bold text-slate-400 mt-1">
                                    <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">{prog.difficulty}</span>
                                    <span>{prog.total_days} Days</span>
                                </div>
                            </div>
                            <div className="size-10 rounded-full border-2 border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-500 transition-all">
                                <span className="material-symbols-outlined">play_arrow</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BiblePath;
