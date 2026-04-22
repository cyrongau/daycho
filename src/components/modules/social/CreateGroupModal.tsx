import React, { useState } from 'react';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthProvider';
import FriendPicker from '../../common/FriendPicker';

interface CreateGroupModalProps {
    onClose: () => void;
    onGroupCreated: () => void;
}

const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ onClose, onGroupCreated }) => {
    const { user } = useAuth();
    const [name, setName] = useState('');
    const [type, setType] = useState('FRIEND_SQUAD');
    const [members, setMembers] = useState<string[]>([]);
    const [creating, setCreating] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !name) return;

        setCreating(true);
        try {
            await apiService.createGroup(name, type);
            // In a real app, invite selected members here
            console.log('Inviting members:', members);
            onGroupCreated();
            onClose();
        } catch (err) {
            console.error(err);
            alert('Failed to create group');
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] w-full max-w-md animate-in zoom-in-95">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-xl font-black text-slate-800">Create Group</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-black text-slate-800 uppercase">Group Name</label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={e => setName(e.target.value)}
                                className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 font-bold focus:border-pink-500 outline-none"
                                placeholder="e.g. The Gospel Gang"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-black text-slate-800 uppercase">Type</label>
                            <div className="flex gap-2">
                                {['FRIEND_SQUAD', 'MUSIC_BAND', 'BIBLE_STUDY'].map(t => (
                                    <button
                                        type="button"
                                        key={t}
                                        onClick={() => setType(t)}
                                        className={`flex-1 py-3 rounded-xl font-bold text-[10px] sm:text-xs transition-colors ${type === t ? 'bg-pink-500 text-white shadow-lg' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                                    >
                                        {t.replace('_', ' ')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-black text-slate-800 uppercase">Invite Friends</label>
                            <FriendPicker onSelectionChange={setMembers} />
                        </div>

                        <button
                            type="submit"
                            disabled={creating}
                            className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-lg shadow-xl hover:bg-slate-800 transition-colors disabled:opacity-50">
                            {creating ? 'Creating...' : 'Create Group'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateGroupModal;
