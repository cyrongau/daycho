import React, { useState } from 'react';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthProvider';

interface AddFriendModalProps {
    onClose: () => void;
}

const AddFriendModal: React.FC<AddFriendModalProps> = ({ onClose }) => {
    const { user } = useAuth();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [searching, setSearching] = useState(false);
    const [sent, setSent] = useState<string[]>([]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        setSearching(true);
        try {
            const users = await apiService.searchUsers(query);
            // Filter out self
            setResults(users.filter(u => u.id !== user?.id));
        } catch (error) {
            console.error('Search failed:', error);
        } finally {
            setSearching(false);
        }
    };

    const sendRequest = async (recipientId: string) => {
        if (!user) return;
        try {
            await apiService.sendFriendRequest(recipientId);
            setSent(prev => [...prev, recipientId]);
        } catch (err) {
            console.error(err);
            alert('Failed to send request. Maybe already sent?');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] w-full max-w-md animate-in zoom-in-95">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="text-xl font-black text-slate-800">Add Friend</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search by name..."
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                            className="flex-1 bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 font-bold focus:border-pink-500 outline-none"
                        />
                        <button type="submit" className="bg-pink-500 text-white px-6 rounded-xl font-bold hover:bg-pink-600 transition-colors">
                            Search
                        </button>
                    </form>

                    <div className="max-h-60 overflow-y-auto space-y-2">
                        {searching && <p className="text-center text-slate-400 font-bold">Searching...</p>}
                        {!searching && results.length === 0 && query && <p className="text-center text-slate-400 font-bold">No users found.</p>}

                        {results.map(u => (
                            <div key={u.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <img src={u.avatar} alt={u.name} className="size-10 rounded-full bg-slate-200" />
                                    <div>
                                        <p className="font-bold text-slate-800">{u.name}</p>
                                        <p className="text-xs font-bold text-slate-400 uppercase">{u.role}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => sendRequest(u.id)}
                                    disabled={sent.includes(u.id)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wide transition-colors ${sent.includes(u.id) ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-500 hover:bg-pink-500 hover:text-white'}`}>
                                    {sent.includes(u.id) ? 'Sent' : 'Add'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddFriendModal;
