import React, { useState, useEffect } from 'react';
import { dbService } from '../../../services/dbService';
import { UserProfile } from '../../../types';

interface TutorMarketplaceProps {
    onBack: () => void;
}

const TutorMarketplace: React.FC<TutorMarketplaceProps> = ({ onBack }) => {
    const [tutors, setTutors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTutors();
    }, []);

    const loadTutors = async () => {
        // Try getting real tutors, fallback to mock data for the prototype since we likely don't have tutor users created yet
        const realTutors = await dbService.getTutors();
        if (realTutors && realTutors.length > 0) {
            setTutors(realTutors);
        } else {
            setTutors([
                { id: 't1', name: 'Sarah Jenkins', subjects: ['Math', 'Science'], hourly_rate: 45, rating: 4.9, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100', bio: 'Certified Math teacher with 10 years experience.' },
                { id: 't2', name: 'David Lee', subjects: ['Coding', 'Robotics'], hourly_rate: 60, rating: 5.0, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100', bio: 'Ex-Google engineer teaching kids python.' },
                { id: 't3', name: 'Emily Chen', subjects: ['Piano', 'Music Theory'], hourly_rate: 40, rating: 4.8, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100', bio: 'Concert pianist inspiring young musicians.' },
                { id: 't4', name: 'James Wilson', subjects: ['Bible Study', 'History'], hourly_rate: 35, rating: 4.9, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100', bio: 'Theology graduate passionate about stories.' },
            ]);
        }
        setLoading(false);
    };

    return (
        <div className="animate-in fade-in slide-in-from-right-4">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={onBack} className="p-2 bg-white rounded-full hover:bg-slate-50 transition-colors">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <div>
                    <h2 className="text-3xl font-black text-slate-800">Find a Tutor</h2>
                    <p className="text-slate-500 font-medium">Expert guidance specifically chosen for your child's needs.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tutors.map(tutor => (
                    <div key={tutor.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                        <div className="flex items-start justify-between mb-4">
                            <img src={tutor.avatar} alt={tutor.name} className="size-16 rounded-2xl object-cover shadow-md" />
                            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg text-yellow-600 font-bold text-xs">
                                <span className="material-symbols-outlined text-sm fill-1">star</span>
                                {tutor.rating}
                            </div>
                        </div>

                        <h3 className="text-xl font-black text-slate-800">{tutor.name}</h3>
                        <p className="text-sm text-slate-500 font-medium line-clamp-2 mb-4 h-10">{tutor.bio}</p>

                        <div className="flex flex-wrap gap-2 mb-6">
                            {tutor.subjects?.map((sub: string) => (
                                <span key={sub} className="bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase px-2 py-1 rounded-md">{sub}</span>
                            ))}
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                            <div className="text-slate-800 font-black text-lg">${tutor.hourly_rate}<span className="text-xs font-medium text-slate-400">/hr</span></div>
                            <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary hover:text-slate-900 transition-colors">
                                Book Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TutorMarketplace;
