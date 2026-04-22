import React, { useState } from 'react';

const ContentModeration: React.FC = () => {
    const [reports] = useState([
        { id: 1, type: 'COMMENT', content: 'This is stupid!', user: 'Lucas P.', reason: 'Bullying' },
        { id: 2, type: 'IMAGE', content: '[ImageUrl]', user: 'Guest_123', reason: 'Inappropriate' },
    ]);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold">Content Moderation</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reports.map((report) => (
                    <div key={report.id} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                            <span className="bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border border-red-500/20">
                                {report.reason}
                            </span>
                            <span className="text-slate-500 text-xs font-bold">{report.type}</span>
                        </div>

                        <div className="flex-1">
                            <p className="text-white font-medium italic">"{report.content}"</p>
                            <p className="text-slate-400 text-sm mt-2">Reported by System • Author: {report.user}</p>
                        </div>

                        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-700">
                            <button className="flex-1 bg-green-600/20 text-green-400 py-2 rounded-lg font-bold hover:bg-green-600/30">
                                Approve
                            </button>
                            <button className="flex-1 bg-red-600/20 text-red-400 py-2 rounded-lg font-bold hover:bg-red-600/30">
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

                {reports.length === 0 && (
                    <div className="col-span-full p-20 text-center text-slate-500 border-2 border-dashed border-slate-800 rounded-3xl">
                        <span className="material-symbols-outlined text-4xl mb-4">check_circle</span>
                        <p className="font-bold">All caught up! No active reports.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContentModeration;
