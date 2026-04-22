import React, { useState, useEffect } from 'react';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthProvider';

const StudentGroups: React.FC = () => {
    const { user } = useAuth();
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStudents();
    }, [user]);

    const loadStudents = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const data = await apiService.getMyStudents();
            if (data && data.length > 0) {
                setStudents(data);
            } else {
                // Mock data if empty for demo
                setStudents([
                    { id: '1', name: 'Leo', tier: 'TIER2', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo' },
                    { id: '2', name: 'Mia', tier: 'TIER1', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mia' }
                ]);
            }
        } catch (error) {
            console.error('Failed to load students:', error);
            // Fallback for demo
            setStudents([
                { id: '1', name: 'Leo', tier: 'TIER2', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo' },
                { id: '2', name: 'Mia', tier: 'TIER1', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mia' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in">
            <header>
                <h2 className="text-3xl font-black text-slate-800">My Students</h2>
                <p className="text-slate-500 font-medium">Track progress and manage your groups.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students.map((student) => (
                    <div key={student.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center text-center hover:border-indigo-200 transition-colors cursor-pointer group">
                        <div className="relative mb-4">
                            <img src={student.avatar} className="size-24 rounded-full bg-slate-100 group-hover:scale-105 transition-transform" alt={student.name} />
                            <div className="absolute bottom-0 right-0 bg-indigo-500 text-white text-xs font-black px-2 py-0.5 rounded-full uppercase border-2 border-white">
                                {student.tier}
                            </div>
                        </div>
                        <h3 className="text-xl font-black text-slate-800">{student.name}</h3>
                        <p className="text-slate-400 font-bold text-sm mb-6">Last lesson: 2 days ago</p>

                        <div className="w-full flex gap-2">
                            <button className="flex-1 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-100 transition-colors">
                                View Profile
                            </button>
                            <button className="flex-1 py-2 bg-slate-50 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors">
                                Message
                            </button>
                        </div>
                    </div>
                ))}

                {/* Add New Student Placeholder */}
                <div className="border-4 border-dashed border-slate-200 rounded-[2rem] p-6 flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:border-indigo-300 hover:text-indigo-500 transition-colors min-h-[250px]">
                    <span className="material-symbols-outlined text-4xl mb-2">person_add</span>
                    <span className="font-bold">Invite Student</span>
                </div>
            </div>
        </div>
    );
};

export default StudentGroups;
