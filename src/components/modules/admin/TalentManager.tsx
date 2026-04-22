import React, { useState, useEffect } from 'react';
import { dbService } from '../../../services/dbService';
import { supabase } from '../../../services/supabaseClient';

const AdminTalentManager: React.FC = () => {
    const [registrations, setRegistrations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRegistrations();
    }, []);

    const loadRegistrations = async () => {
        setLoading(true);
        // Fetch all pending registrations
        const { data, error } = await supabase
            .from('registrations')
            .select('*, user:profiles(name, avatar, id)')
            .eq('status', 'PENDING');

        if (data) setRegistrations(data);
        setLoading(false);
    };

    const handleAction = async (id: string, status: 'APPROVED' | 'REJECTED') => {
        const { error } = await supabase
            .from('registrations')
            .update({ status })
            .eq('id', id);

        if (!error) {
            setRegistrations(prev => prev.filter(r => r.id !== id));
            alert(`Audition ${status}`);
        }
    };

    return (
        <div className="bg-white p-8 rounded-3xl shadow-xl mt-8">
            <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-purple-500">star</span>
                Talent Auditions Review
            </h3>

            {loading ? (
                <p>Loading auditions...</p>
            ) : registrations.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl text-slate-400 font-bold">
                    No pending auditions to review.
                </div>
            ) : (
                <div className="space-y-4">
                    {registrations.map(reg => (
                        <div key={reg.id} className="flex items-center gap-6 p-4 rounded-xl border border-slate-100 bg-slate-50">
                            <div className="flex items-center gap-4 flex-1">
                                <img src={reg.user?.avatar || 'https://via.placeholder.com/50'} className="size-12 rounded-full bg-slate-200" alt="User" />
                                <div>
                                    <h4 className="font-bold text-slate-800">{reg.user?.name}</h4>
                                    <p className="text-xs font-bold text-slate-400 uppercase">{reg.category}</p>
                                </div>
                            </div>

                            <a
                                href={reg.video_url}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 text-blue-500 font-bold hover:underline"
                            >
                                <span className="material-symbols-outlined">smart_display</span>
                                Watch Video
                            </a>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleAction(reg.id, 'APPROVED')}
                                    className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-black text-xs uppercase hover:bg-green-200 transition-colors">
                                    Approve
                                </button>
                                <button
                                    onClick={() => handleAction(reg.id, 'REJECTED')}
                                    className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-black text-xs uppercase hover:bg-red-200 transition-colors">
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminTalentManager;
