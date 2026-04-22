import React, { useState } from 'react';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthProvider';
import { useToast } from '../../common/ToastContext';

interface TaskAssignerProps {
    childrenList: any[]; // Ideally strict type
    onBack: () => void;
}

const TaskAssigner: React.FC<TaskAssignerProps> = ({ childrenList, onBack }) => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [title, setTitle] = useState('');
    const [points, setPoints] = useState(10);
    const [selectedChild, setSelectedChild] = useState(childrenList[0]?.id || '');
    const [category, setCategory] = useState('CHORE');

    // ...

    const handleAssign = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        try {
            await apiService.assignTask(selectedChild, {
                title,
                points,
                category,
                icon: category === 'CHORE' ? 'cleaning_services' : 'school'
            });
            showToast('Task Assigned Successfully!', 'success');
            onBack();
        } catch (err) {
            console.error(err);
            showToast('Failed to assign task. Please try again.', 'error');
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-right-4 max-w-2xl mx-auto">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 bg-white rounded-full hover:bg-slate-50 transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div>
                    <h2 className="text-3xl font-black text-slate-800">Assign New Task</h2>
                    <p className="text-slate-500 font-medium">Create chores or learning goals with rewards.</p>
                </div>
            </header>

            <form onSubmit={handleAssign} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-6">
                <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-2">Task Title</label>
                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="e.g. Clean your room"
                        className="w-full p-4 rounded-xl border border-slate-200 font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-black uppercase text-slate-400 mb-2">Category</label>
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className="w-full p-4 rounded-xl border border-slate-200 font-bold text-slate-700 bg-white"
                        >
                            <option value="CHORE">🏠 Chore</option>
                            <option value="MATH">🧮 Math</option>
                            <option value="READING">📚 Reading</option>
                            <option value="BIBLE">✝️ Bible</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-black uppercase text-slate-400 mb-2">Points Reward</label>
                        <input
                            type="number"
                            value={points}
                            onChange={e => setPoints(Number(e.target.value))}
                            className="w-full p-4 rounded-xl border border-slate-200 font-bold text-slate-700"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-black uppercase text-slate-400 mb-2">Assign To</label>
                    <div className="flex gap-4">
                        {childrenList.length > 0 ? childrenList.map(child => (
                            <div
                                key={child.id}
                                onClick={() => setSelectedChild(child.id)}
                                className={`flex-1 p-4 rounded-xl border-2 cursor-pointer flex items-center gap-3 transition-all ${selectedChild === child.id ? 'border-indigo-500 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
                            >
                                <img src={child.avatar} className="size-8 rounded-full" alt={child.name} />
                                <span className="font-bold text-slate-700">{child.name}</span>
                            </div>
                        )) : (
                            <p className="text-slate-400 italic">No children linked to account.</p>
                        )}
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                >
                    <span className="material-symbols-outlined">add_task</span>
                    Assign Quest
                </button>
            </form>
        </div>
    );
};

export default TaskAssigner;
