import React, { useState, useEffect } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { Task, ModuleType } from '../../types';
import { apiService } from '../../services/apiService';
import { useAuth } from '../../contexts/AuthProvider';

interface TasksModuleProps {
    onBack: () => void;
    setActiveModule: (m: ModuleType) => void;
}

const TasksModule: React.FC<TasksModuleProps> = ({ onBack, setActiveModule }) => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            loadTasks();
        } else {
            // Fallback for demo mode (mockLogin has fake IDs but no DB record)
            setTasks([
                { id: 't1', title: 'Daily Bible Verse (Demo)', points: 10, category: 'BIBLE', status: 'PENDING', icon: 'menu_book' },
                { id: 't2', title: 'Math Quiz: Level 1 (Demo)', points: 20, category: 'MATH', status: 'IN_PROGRESS', icon: 'calculate' },
            ]);
            setLoading(false);
        }
    }, [user]);

    const loadTasks = async () => {
        if (!user) return;
        try {
            const dbTasks = await apiService.getMyTasks();
            if (dbTasks && dbTasks.length > 0) {
                setTasks(dbTasks);
            } else {
                // If no tasks in DB, maybe fallback or show empty
                setTasks([
                    { id: 't1', title: 'Daily Bible Verse (Demo)', points: 10, category: 'BIBLE', status: 'PENDING', icon: 'menu_book' },
                    { id: 't2', title: 'Math Quiz: Level 1 (Demo)', points: 20, category: 'MATH', status: 'IN_PROGRESS', icon: 'calculate' },
                ]);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const toggleTask = async (task: Task) => {
        // Optimistic update
        const newStatus = task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
        setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: newStatus } : t));

        if (!user?.id.startsWith('demo-')) {
            try {
                await apiService.updateTaskStatus(task.id, newStatus);
            } catch (err) {
                console.error('Failed to update task status', err);
                // Revert on error
                setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: task.status } : t));
            }
        }
    };

    const progress = tasks.length > 0 ? (tasks.filter(t => t.status === 'COMPLETED').length / tasks.length) * 100 : 0;

    return (
        <div className="py-10 max-w-4xl mx-auto space-y-10">
            <SubjectHeader title="Daily Quests" icon="task_alt" color="bg-indigo-600" onBack={onBack} />

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h3 className="text-2xl font-black">Today's Progress</h3>
                        <p className="text-slate-400 font-bold">Complete missions to earn stars!</p>
                    </div>
                    <span className="text-4xl font-black text-indigo-600">{Math.round(progress)}%</span>
                </div>
                <div className="h-6 bg-slate-100 rounded-full overflow-hidden border-4 border-slate-50">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-primary transition-all duration-1000" style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className="space-y-6">
                {loading ? (
                    <div className="text-center text-slate-400 font-bold">Loading missions...</div>
                ) : tasks.map(task => (
                    <div
                        key={task.id}
                        onClick={() => {
                            if (task.category === 'LIVE_SESSION') setActiveModule('LIVE_SESSION');
                            else toggleTask(task);
                        }}
                        className={`group cursor-pointer bg-white p-6 rounded-[2rem] shadow-lg border-2 transition-all flex items-center gap-6 ${task.status === 'COMPLETED' ? 'border-green-200 opacity-70 scale-95' : 'border-slate-50 hover:border-indigo-100'}`}
                    >
                        <div className={`size-16 rounded-2xl flex items-center justify-center text-white ${task.status === 'COMPLETED' ? 'bg-green-500' : 'bg-slate-200 group-hover:bg-indigo-500'} transition-colors`}>
                            <span className="material-symbols-outlined text-3xl">
                                {task.status === 'COMPLETED' ? 'check_circle' : task.icon || 'star'}
                            </span>
                        </div>
                        <div className="flex-1">
                            <h4 className={`text-xl font-black ${task.status === 'COMPLETED' ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                                {task.title}
                            </h4>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{task.category}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-yellow-500 text-sm fill-1">star</span>
                            <span className="font-black text-slate-700">+{task.points}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TasksModule;
