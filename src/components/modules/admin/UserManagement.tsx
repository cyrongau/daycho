import React, { useState } from 'react';

const UserManagement: React.FC = () => {
    const [users] = useState([
        { id: 1, name: 'Lucas P.', role: 'CHILD', tier: 'Tier 1' },
        { id: 2, name: 'Sarah J.', role: 'CHILD', tier: 'Tier 2' },
        { id: 3, name: 'Mike T.', role: 'TUTOR', specialty: 'Math' },
        { id: 4, name: 'Emily R.', role: 'PARENT', children: 2 },
    ]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">User Management</h2>
                <div className="flex gap-4">
                    <input
                        placeholder="Search users..."
                        className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white outline-none focus:border-primary"
                    />
                    <button className="bg-primary text-slate-900 px-6 py-2 rounded-xl font-bold hover:brightness-110">
                        + Add User
                    </button>
                </div>
            </div>

            <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
                <table className="w-full text-left">
                    <thead className="bg-slate-900 text-slate-400">
                        <tr>
                            <th className="p-4 font-bold uppercase text-xs tracking-wider">Name</th>
                            <th className="p-4 font-bold uppercase text-xs tracking-wider">Role</th>
                            <th className="p-4 font-bold uppercase text-xs tracking-wider">Details</th>
                            <th className="p-4 font-bold uppercase text-xs tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-slate-700/50 transition-colors">
                                <td className="p-4 font-bold text-white flex items-center gap-3">
                                    <div className="size-8 rounded-full bg-slate-600 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-sm">person</span>
                                    </div>
                                    {user.name}
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-black uppercase ${user.role === 'CHILD' ? 'bg-green-500/20 text-green-400' :
                                            user.role === 'TUTOR' ? 'bg-purple-500/20 text-purple-400' :
                                                'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4 text-slate-400 text-sm">
                                    {user.tier || user.specialty || `${user.children} Children`}
                                </td>
                                <td className="p-4 text-right">
                                    <button className="text-slate-400 hover:text-white mx-2">
                                        <span className="material-symbols-outlined">edit</span>
                                    </button>
                                    <button className="text-slate-400 hover:text-red-400 mx-2">
                                        <span className="material-symbols-outlined">delete</span>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
