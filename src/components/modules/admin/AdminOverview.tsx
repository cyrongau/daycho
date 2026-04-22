import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
    { name: 'Mon', kids: 4000, parents: 2400, tutors: 2400 },
    { name: 'Tue', kids: 3000, parents: 1398, tutors: 2210 },
    { name: 'Wed', kids: 2000, parents: 9800, tutors: 2290 },
    { name: 'Thu', kids: 2780, parents: 3908, tutors: 2000 },
    { name: 'Fri', kids: 1890, parents: 4800, tutors: 2181 },
    { name: 'Sat', kids: 2390, parents: 3800, tutors: 2500 },
    { name: 'Sun', kids: 3490, parents: 4300, tutors: 2100 },
];

const AdminOverview: React.FC = () => {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-black">Dashboard Overview</h1>
                    <p className="text-slate-500">Real-time system health and ecosystem activity monitoring.</p>
                </div>
                <button className="bg-primary text-slate-900 px-6 py-2 rounded-lg font-bold">Generate Report</button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Active Users', val: '124,582', change: '+12.5%' },
                    { label: 'Server Uptime', val: '99.99%', change: '+0.01%' },
                    { label: 'AI Tokens (Daily)', val: '1.2M', change: '-2.4%' },
                    { label: 'Support Queue', val: '42', change: 'Normal' }
                ].map((stat, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
                        <div className="flex justify-between items-start mb-4">
                            <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">{stat.label}</span>
                            <span className="text-[10px] bg-green-500/10 text-green-400 px-2 py-1 rounded">{stat.change}</span>
                        </div>
                        <p className="text-3xl font-black">{stat.val}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900 p-8 rounded-2xl border border-slate-800 h-[400px]">
                    <h3 className="text-lg font-bold mb-8">Active User Trends</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorKids" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#30abe8" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#30abe8" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                            <XAxis dataKey="name" stroke="#555" fontSize={10} />
                            <YAxis stroke="#555" fontSize={10} />
                            <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                            <Area type="monotone" dataKey="kids" stroke="#30abe8" fillOpacity={1} fill="url(#colorKids)" strokeWidth={4} />
                            <Area type="monotone" dataKey="parents" stroke="#8884d8" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 space-y-6">
                    <h3 className="text-lg font-bold">System Integrity</h3>
                    <div className="space-y-4">
                        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex gap-3">
                            <span className="material-symbols-outlined text-red-500">warning</span>
                            <div>
                                <p className="text-sm font-bold text-red-400">Token Surge</p>
                                <p className="text-xs text-red-400/60">User ID #9921 exceeded limit.</p>
                            </div>
                        </div>
                        <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex gap-3">
                            <span className="material-symbols-outlined text-blue-500">info</span>
                            <div>
                                <p className="text-sm font-bold text-blue-400">System Update</p>
                                <p className="text-xs text-blue-400/60">v2.4.1 ready for deploy.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
