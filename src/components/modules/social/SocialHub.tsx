import React, { useState, useEffect } from 'react';
import SubjectHeader from '../../common/SubjectHeader';
import { apiService } from '../../../services/apiService';
import { useAuth } from '../../../contexts/AuthProvider';
import AddFriendModal from './AddFriendModal';
import CreateGroupModal from './CreateGroupModal';

interface SocialHubProps {
    onBack: () => void;
}

const SocialHub: React.FC<SocialHubProps> = ({ onBack }) => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<'FRIENDS' | 'GROUPS'>('FRIENDS');
    const [friends, setFriends] = useState<any[]>([]);
    const [groups, setGroups] = useState<any[]>([]);
    const [showAddFriend, setShowAddFriend] = useState(false);
    const [showCreateGroup, setShowCreateGroup] = useState(false);

    useEffect(() => {
        if (user) loadSocialData();
    }, [user]);

    const loadSocialData = async () => {
        if (!user) return;
        try {
            const [friendsData, groupsData] = await Promise.all([
                apiService.getFriends(),
                apiService.getGroups()
            ]);

            setFriends(friendsData || []);
            setGroups(groupsData || []);
        } catch (error) {
            console.error('Failed to load social data:', error);
            // Fallback for demo if API fails
            setFriends([
                { id: 1, name: 'Lucas', avatar: 'https://images.unsplash.com/photo-1599839572621-39266189a746?w=100', status: 'Online' },
                { id: 2, name: 'Sophia', avatar: 'https://images.unsplash.com/photo-1517677130602-23a3205f8744?w=100', status: 'Offline' }
            ]);
            setGroups([
                { id: 1, name: 'Gospel Rockers', type: 'MUSIC_BAND', members: 4, icon: 'music_note' },
                { id: 2, name: 'Bible Explorers', type: 'BIBLE_STUDY', members: 6, icon: 'menu_book' }
            ]);
        }
    };

    return (
        <div className="py-10">
            {showAddFriend && <AddFriendModal onClose={() => setShowAddFriend(false)} />}
            {showCreateGroup && <CreateGroupModal onClose={() => setShowCreateGroup(false)} onGroupCreated={loadSocialData} />}

            <SubjectHeader title="Social Hub" icon="groups" color="bg-pink-500" onBack={onBack} />
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Tabs */}
                <div className="flex justify-center gap-4 bg-white p-2 rounded-full w-fit mx-auto shadow-md">
                    <button
                        onClick={() => setActiveTab('FRIENDS')}
                        className={`px-6 py-2 rounded-full font-black text-sm transition-all ${activeTab === 'FRIENDS' ? 'bg-pink-500 text-white shadow-lg' : 'text-slate-400 hover:text-pink-500'}`}
                    >
                        My Squad
                    </button>
                    <button
                        onClick={() => setActiveTab('GROUPS')}
                        className={`px-6 py-2 rounded-full font-black text-sm transition-all ${activeTab === 'GROUPS' ? 'bg-pink-500 text-white shadow-lg' : 'text-slate-400 hover:text-pink-500'}`}
                    >
                        My Groups
                    </button>
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-pink-50 min-h-[400px]">
                    {activeTab === 'FRIENDS' ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-left-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-2xl font-black text-slate-800">Online Friends</h3>
                                <button
                                    onClick={() => setShowAddFriend(true)}
                                    className="bg-pink-100 text-pink-600 px-4 py-2 rounded-xl font-bold text-xs hover:bg-pink-200 transition-colors flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">person_add</span>
                                    Invite
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {friends.map((friend: any) => (
                                    <div key={friend.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-pink-50 transition-colors group cursor-pointer bg-slate-50">
                                        <div className="relative">
                                            <img src={friend.avatar || friend.friend?.avatar} className="size-14 rounded-full border-2 border-white shadow-sm" alt="Friend" />
                                            <div className={`absolute bottom-0 right-0 size-4 border-2 border-white rounded-full ${friend.status === 'Online' ? 'bg-green-500' : 'bg-slate-300'}`} />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-slate-800 text-lg">{friend.name || friend.friend?.name}</h4>
                                            <p className="text-xs font-bold text-slate-400 uppercase">{friend.status || 'Friend'}</p>
                                        </div>
                                        <button className="size-10 rounded-full bg-white flex items-center justify-center text-slate-300 group-hover:text-pink-500 shadow-sm">
                                            <span className="material-symbols-outlined">chat</span>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                            <div className="flex justify-between items-center">
                                <h3 className="text-2xl font-black text-slate-800">Active Groups</h3>
                                <button
                                    onClick={() => setShowCreateGroup(true)}
                                    className="bg-pink-100 text-pink-600 px-4 py-2 rounded-xl font-bold text-xs hover:bg-pink-200 transition-colors flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">group_add</span>
                                    Create Group
                                </button>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                {groups.map((group: any) => (
                                    <div key={group.id} className="flex items-center gap-6 p-6 rounded-3xl border-2 border-slate-50 hover:border-pink-200 transition-colors cursor-pointer">
                                        <div className="size-16 bg-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-pink-200">
                                            <span className="material-symbols-outlined text-3xl">{group.icon}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-black text-xl text-slate-800">{group.name}</h4>
                                            <p className="text-sm font-bold text-slate-400">
                                                {group.type?.replace('_', ' ')} • {group.members || 1} Members
                                            </p>
                                        </div>
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="size-8 rounded-full bg-slate-200 border-2 border-white" />
                                            ))}
                                            <div className="size-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-black text-slate-500">+2</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SocialHub;
