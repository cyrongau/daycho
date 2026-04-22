import React from 'react';

const ScreenTime: React.FC = () => {
    return (
        <div className="max-w-2xl animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-black mb-10">Control & Boundaries</h2>
            <div className="space-y-8">
                {[
                    { name: 'Leo', limit: '60 min', used: '42 min' },
                    { name: 'Mia', limit: '120 min', used: '95 min' }
                ].map(kid => (
                    <div key={kid.name} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black">{kid.name}'s Timer</h3>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-black">APP ACTIVE</span>
                        </div>
                        <div className="flex items-center gap-6 mb-8">
                            <div className="flex-1">
                                <div className="flex justify-between mb-2 text-sm font-bold text-slate-500">
                                    <span>Time Used</span>
                                    <span>{kid.used} / {kid.limit}</span>
                                </div>
                                <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary" style={{ width: '70%' }} />
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button className="flex-1 py-3 bg-red-100 text-red-600 font-bold rounded-xl hover:bg-red-200 transition-all">Lock App Now</button>
                            <button className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all">Edit Limit</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ScreenTime;
