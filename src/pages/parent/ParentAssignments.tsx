import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/apiService';
import { useAuth } from '../../contexts/AuthProvider';
import TaskAssigner from '../../components/modules/parent/TaskAssigner';

const ParentAssignments: React.FC = () => {
    const { user } = useAuth();
    const [children, setChildren] = useState<any[]>([]);
    const [activeChild, setActiveChild] = useState<string | null>(null);
    const [tasks, setTasks] = useState<any[]>([]);
    const [view, setView] = useState<'LIST' | 'ASSIGN'>('LIST');

    useEffect(() => {
        if (user) loadChildren();
    }, [user]);

    useEffect(() => {
        if (activeChild) loadTasks(activeChild);
    }, [activeChild]);

    const loadChildren = async () => {
        if (!user) return;
        try {
            const data = await apiService.getFamily();
            if (data && data.length > 0) {
                setChildren(data);
                setActiveChild(data[0].id);
            }
        } catch (error) {
            console.error('Failed to load family:', error);
        }
    };

    const loadTasks = async (childId: string) => {
        try {
            const data = await apiService.getTasks(childId);
            setTasks(data || []);
        } catch (error) {
            console.error('Failed to load tasks:', error);
        }
    };

    if (view === 'ASSIGN') {
        return <TaskAssigner childrenList={children} onBack={() => {
            setView('LIST');
            if (activeChild) loadTasks(activeChild);
        }} />;
    }

    return (
        <div className="space-y-8 animate-in fade-in">
            <header className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black text-slate-800">Assignments</h2>
                    <p className="text-slate-500 font-medium">Manage chores and learning quests.</p>
                </div>
                <button
                    onClick={() => setView('ASSIGN')}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-200">
                    <span className="material-symbols-outlined">add</span>
                    New Task
                </button>
            </header>

            {/* Child Selector tabs */}
            {children.length > 0 && (
                <div className="flex gap-2 border-b border-slate-200 pb-1 overflow-x-auto">
                    {children.map(child => (
                        <button
                            key={child.id}
                            onClick={() => setActiveChild(child.id)}
                            className={`px-6 py-2 rounded-t-xl font-bold transition-all whitespace-nowrap ${activeChild === child.id ? 'bg-white border-x border-t border-slate-200 text-indigo-600 -mb-px' : 'text-slate-400 hover:text-indigo-400 hover:bg-slate-100'}`}
                        >
                            {child.name}
                        </button>
                    ))}
                </div>
            )}

            {/* Task List */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 min-h-[400px]">
                {tasks.length === 0 ? (
                    <div className="text-center py-20">
                        <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">checklist</span>
                        <p className="text-slate-400 font-bold text-lg">No active tasks for this child.</p>
                        <p className="text-slate-300">Assign a quest to get them started!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {tasks.map(task => (
                            <div key={task.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors">
                                <div className={`size-12 rounded-full flex items-center justify-center text-white shadow-md ${task.status === 'COMPLETED' ? 'bg-green-500' : 'bg-indigo-500'}`}>
                                    <span className="material-symbols-outlined">{task.icon || 'star'}</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className={`font-bold text-lg ${task.status === 'COMPLETED' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{task.title}</h4>
                                    <div className="flex gap-2 text-xs font-bold uppercase mt-1">
                                        <span className="text-indigo-400">{task.category}</span>
                                        <span className="text-yellow-500">+{task.points} pts</span>
                                    </div>
                                </div>
                                <div className={`px-3 py-1 rounded-lg text-xs font-black uppercase ${task.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                                    {task.status.replace('_', ' ')}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ParentAssignments;
