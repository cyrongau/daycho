import React, { useState } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { TutorAgent } from '../../services/ai/tutorAgent';
import { UserProfile } from '../../types';

interface MathModuleProps {
    user: UserProfile;
    onBack: () => void;
}

const MathModule: React.FC<MathModuleProps> = ({ user, onBack }) => {
    const [mathHint, setMathHint] = useState('');
    const [loading, setLoading] = useState(false);
    const problem = "12 + 15";

    const handleHint = async () => {
        setLoading(true);
        // Fallback tier if user undefined (preview/demo issues)
        const tier = user?.tier || 'TIER1';
        const hintText = await TutorAgent.getMathHint(problem, tier);
        setMathHint(hintText);
        setLoading(false);
    };

    return (
        <div className="py-10">
            <SubjectHeader title="Math Lab" icon="calculate" color="bg-blue-500" onBack={onBack} />
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-4 border-slate-50 space-y-6">
                    <h3 className="text-2xl font-black text-slate-800">Today's Challenge</h3>
                    <div className="bg-blue-50 p-8 rounded-3xl text-center">
                        <p className="text-4xl font-black text-blue-700">{problem} = ?</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={handleHint}
                            disabled={loading}
                            className="flex-1 bg-blue-500 text-white py-4 rounded-2xl font-black text-xl shadow-lg disabled:opacity-50"
                        >
                            {loading ? 'Thinking...' : 'Get a Hint'}
                        </button>
                    </div>
                    {mathHint && (
                        <div className="bg-yellow-50 p-6 rounded-2xl border-2 border-yellow-100 animate-in slide-in-from-top-2">
                            <p className="font-bold text-yellow-800">💡 Hint: {mathHint}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MathModule;
