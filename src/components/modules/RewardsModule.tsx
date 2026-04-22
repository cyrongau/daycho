import React from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { UserProfile } from '../../types';

interface RewardsModuleProps {
    user: UserProfile;
    onBack: () => void;
}

const RewardsModule: React.FC<RewardsModuleProps> = ({ user, onBack }) => {
    const prizes = [
        { name: 'Super Cape', cost: 100, icon: 'apparel' },
        { name: 'Dino Egg', cost: 250, icon: 'egg' },
        { name: 'Space Helmet', cost: 500, icon: 'rocket_launch' },
        { name: 'Gold Trophy', cost: 1000, icon: 'emoji_events' }
    ];

    return (
        <div className="py-10">
            <SubjectHeader title="Prize Shop" icon="redeem" color="bg-rose-500" onBack={onBack} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {prizes.map((p, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100 flex flex-col items-center gap-4 hover:-translate-y-2 transition-transform">
                        <div className="size-24 bg-rose-500 text-white rounded-3xl flex items-center justify-center shadow-xl">
                            <span className="material-symbols-outlined text-5xl">{p.icon}</span>
                        </div>
                        <h4 className="font-black text-xl">{p.name}</h4>
                        <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-100">
                            <span className="material-symbols-outlined text-yellow-500 text-sm fill-1">star</span>
                            <span className="font-black text-yellow-700">{p.cost} Stars</span>
                        </div>
                        <button
                            disabled={user.stars < p.cost}
                            className={`w-full py-3 rounded-2xl font-black mt-2 transition-colors ${user.stars >= p.cost ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                        >
                            Buy Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RewardsModule;
