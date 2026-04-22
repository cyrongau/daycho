import React, { useState, useEffect } from 'react';
import { AnalyticsAgent } from '../../../services/ai/analyticsAgent';
import { apiService } from '../../../services/apiService';

interface ParentReportProps {
    childId: string; // Ideally pass full child object or fetch it
    onClose: () => void;
}

const ParentReport: React.FC<ParentReportProps> = ({ childId, onClose }) => {
    const [report, setReport] = useState<string>('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        generateReport();
    }, [childId]);

    const generateReport = async () => {
        setLoading(true);
        try {
            // Fetch real data to feed the agent
            const profile = await apiService.getProfile(childId);
            const logs = await apiService.getRecentActivity(childId);
            const tasks = await apiService.getTasks(childId);

            if (profile) {
                const reportText = await AnalyticsAgent.generateWeeklyReport(profile.name, logs, tasks);
                setReport(reportText);
            } else {
                setReport("Could not load child profile.");
            }
        } catch (error) {
            console.error("Report gen error:", error);
            setReport("Unable to generate report at this time. Please ensure the API is reachable.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-[2rem] max-w-2xl w-full p-8 shadow-2xl animate-in zoom-in-95">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                        <div className="size-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                            <span className="material-symbols-outlined text-2xl">assessment</span>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-800">Weekly AI Insight</h2>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Powered by DayCho Analytics</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 min-h-[300px]">
                    {loading ? (
                        <div className="h-full flex flex-col items-center justify-center gap-4 py-20">
                            <div className="size-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                            <p className="text-indigo-400 font-bold animate-pulse">Analyzing progress...</p>
                        </div>
                    ) : (
                        <div className="prose prose-indigo max-w-none">
                            <div className="whitespace-pre-wrap font-medium text-slate-600 leading-relaxed">
                                {report}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-6 flex justify-end gap-4">
                    <button onClick={onClose} className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl">
                        Done
                    </button>
                    <button className="px-6 py-3 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center gap-2">
                        <span className="material-symbols-outlined">share</span>
                        Share
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ParentReport;
