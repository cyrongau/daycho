import React from 'react';

interface BadgesModuleProps {
    onBack: () => void;
}

const BadgesModule: React.FC<BadgesModuleProps> = ({ onBack }) => {
    const badges = [
        { id: 1, name: 'Math Master', icon: 'calculate', color: 'bg-blue-500', desc: 'Solved 50 problems', unlocked: true },
        { id: 2, name: 'Artistic Soul', icon: 'palette', color: 'bg-pink-500', desc: 'Shared 10 drawings', unlocked: true },
        { id: 3, name: 'Bible Scholar', icon: 'menu_book', color: 'bg-amber-500', desc: 'Read 5 stories', unlocked: true },
        { id: 4, name: 'Early Bird', icon: 'wb_sunny', color: 'bg-orange-500', desc: 'Logged in before 8AM', unlocked: true },
        { id: 5, name: 'Life Hero', icon: 'psychology', color: 'bg-orange-600', desc: 'Solves social puzzles', unlocked: true },
    ];

    return (
        <div className="py-10 max-w-5xl mx-auto space-y-12">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black">Trophy Case</h1>
                    <p className="text-slate-500 font-bold mt-2">Showing off your achievements!</p>
                </div>
                <button onClick={onBack} className="text-slate-400 font-bold hover:text-primary transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined">close</span> Close
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {badges.map(badge => (
                    <div
                        key={badge.id}
                        className={`relative bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-100 flex flex-col items-center text-center gap-4 transition-all duration-500 ${badge.unlocked ? 'hover:-translate-y-2' : 'opacity-40 grayscale pointer-events-none'}`}
                    >
                        <div className={`size-24 ${badge.color} rounded-3xl flex items-center justify-center text-white shadow-xl ${badge.unlocked ? 'animate-bubble' : ''}`}>
                            <span className="material-symbols-outlined text-5xl">{badge.icon}</span>
                        </div>
                        <div>
                            <h4 className="font-black text-lg">{badge.name}</h4>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{badge.desc}</p>
                        </div>
                        {badge.unlocked && (
                            <div className="absolute top-4 right-4 bg-green-500 text-white p-1 rounded-full shadow-md">
                                <span className="material-symbols-outlined text-sm">check</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BadgesModule;
