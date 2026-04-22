import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/apiService';
import { useAuth } from '../../contexts/AuthProvider';

interface FriendPickerProps {
    onSelectionChange: (selectedIds: string[]) => void;
    maxSelection?: number;
}

const FriendPicker: React.FC<FriendPickerProps> = ({ onSelectionChange, maxSelection = 10 }) => {
    const { user } = useAuth();
    const [friends, setFriends] = useState<any[]>([]);
    const [selected, setSelected] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        useEffect(() => {
            const loadFriends = async () => {
                if (!user) return;
                try {
                    const data = await apiService.getFriends();
                    setFriends(data || []);
                } catch (err) {
                    console.error('Failed to load friends', err);
                } finally {
                    setLoading(false);
                }
            };
            loadFriends();
        }, [user]);
    }, [user]);

    const toggleFriend = (id: string) => {
        setSelected(prev => {
            const newSelection = prev.includes(id)
                ? prev.filter(fid => fid !== id)
                : [...prev, id].slice(0, maxSelection);

            onSelectionChange(newSelection);
            return newSelection;
        });
    };

    if (loading) return <div className="text-center p-4 text-slate-400 font-bold">Loading friends...</div>;

    if (friends.length === 0) return (
        <div className="text-center p-6 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold">You haven't added any friends yet!</p>
        </div>
    );

    return (
        <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto p-1">
            {friends.map((f: any) => {
                const friend = f.friend || f; // Handle join structure
                const isSelected = selected.includes(friend.id);
                return (
                    <div
                        key={friend.id}
                        onClick={() => toggleFriend(friend.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'bg-pink-50 border-pink-500' : 'bg-white border-slate-100 hover:bg-slate-50'}`}
                    >
                        <div className="relative">
                            <img src={friend.avatar} alt={friend.name} className="size-10 rounded-full bg-slate-200" />
                            {isSelected && (
                                <div className="absolute -top-1 -right-1 bg-pink-500 text-white rounded-full p-0.5">
                                    <span className="material-symbols-outlined text-xs font-bold block">check</span>
                                </div>
                            )}
                        </div>
                        <span className={`font-bold text-sm ${isSelected ? 'text-pink-700' : 'text-slate-600'}`}>{friend.name}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default FriendPicker;
