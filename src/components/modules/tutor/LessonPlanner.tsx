import React, { useState } from 'react';
import { LessonPlannerAgent } from '../../../services/ai/lessonPlannerAgent';

interface LessonPlannerProps {
    onClose: () => void;
}

const LessonPlanner: React.FC<LessonPlannerProps> = ({ onClose }) => {
    const [topic, setTopic] = useState('');
    const [level, setLevel] = useState('Age 8-10');
    const [duration, setDuration] = useState(45);
    const [plan, setPlan] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const result = await LessonPlannerAgent.generateLessonPlan(topic, level, duration);
        setPlan(result);
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden animate-in zoom-in-95">
                {/* Header */}
                <div className="bg-indigo-600 p-6 flex justify-between items-center text-white">
                    <div className="flex items-center gap-3">
                        <div className="size-10 bg-white/20 rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined">menu_book</span>
                        </div>
                        <h2 className="text-xl font-black">AI Lesson Planner</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    {/* Sidebar / Form */}
                    <div className="w-1/3 bg-slate-50 p-6 border-r border-slate-200 overflow-y-auto">
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div>
                                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Lesson Topic</label>
                                <input
                                    value={topic}
                                    onChange={e => setTopic(e.target.value)}
                                    placeholder="e.g. Fractions, The Solar System..."
                                    className="w-full p-4 rounded-xl border border-slate-200 font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Student Level</label>
                                <select
                                    value={level}
                                    onChange={e => setLevel(e.target.value)}
                                    className="w-full p-4 rounded-xl border border-slate-200 font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                                >
                                    <option>Age 4-6 (Preschool)</option>
                                    <option>Age 6-8 (Early Elementary)</option>
                                    <option>Age 8-10 (Elementary)</option>
                                    <option>Age 10-12 (Pre-Teen)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase text-slate-400 mb-2">Duration (Minutes)</label>
                                <input
                                    type="number"
                                    value={duration}
                                    onChange={e => setDuration(Number(e.target.value))}
                                    className="w-full p-4 rounded-xl border border-slate-200 font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    min={15}
                                    max={120}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !topic}
                                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">auto_awesome</span>
                                        Create Plan
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Result Area */}
                    <div className="flex-1 p-8 overflow-y-auto bg-slate-50/50">
                        {!plan ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50">
                                <span className="material-symbols-outlined text-8xl mb-4">design_services</span>
                                <p className="font-bold text-lg">Enter details to generate a lesson plan</p>
                            </div>
                        ) : (
                            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 animate-in fade-in slide-in-from-right-4">
                                <h1 className="text-3xl font-black text-slate-800 mb-2">{plan.title}</h1>

                                <div className="flex gap-4 mb-8">
                                    <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-black uppercase">{level}</span>
                                    <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-black uppercase">{duration} Minutes</span>
                                </div>

                                <div className="space-y-8">
                                    <section>
                                        <h3 className="text-lg font-black text-slate-700 mb-4 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-indigo-500">flag</span>
                                            Objectives
                                        </h3>
                                        <ul className="list-disc list-inside space-y-2 text-slate-600 font-medium">
                                            {plan.objectives?.map((obj: string, i: number) => (
                                                <li key={i}>{obj}</li>
                                            ))}
                                        </ul>
                                    </section>

                                    <section>
                                        <h3 className="text-lg font-black text-slate-700 mb-4 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-indigo-500">inventory_2</span>
                                            Materials
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {plan.materials?.map((mat: string, i: number) => (
                                                <span key={i} className="bg-slate-100 px-3 py-1 rounded-lg text-sm text-slate-600 font-bold">{mat}</span>
                                            ))}
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-lg font-black text-slate-700 mb-4 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-indigo-500">schedule</span>
                                            Activity Breakdown
                                        </h3>
                                        <div className="space-y-4">
                                            {plan.activities?.map((act: any, i: number) => (
                                                <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                                                    <div className="font-black text-indigo-500 w-16 shrink-0">{act.time}</div>
                                                    <div>
                                                        <h4 className="font-bold text-slate-800">{act.activity}</h4>
                                                        <p className="text-sm text-slate-500 mt-1">{act.notes}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="text-lg font-black text-slate-700 mb-4 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-indigo-500">home_work</span>
                                            Homework
                                        </h3>
                                        <p className="p-4 bg-yellow-50 text-yellow-800 rounded-xl font-medium border border-yellow-100">
                                            {plan.homework}
                                        </p>
                                    </section>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LessonPlanner;
