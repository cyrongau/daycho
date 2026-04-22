import React, { useState } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import { TutorAgent } from '../../services/ai/tutorAgent';
import { UserProfile } from '../../types';
import { dbService } from '../../services/dbService';
import BibleQuiz from './bible/BibleQuiz';
import BibleReader from './bible/BibleReader';
import BiblePath from './bible/BiblePath';

interface BibleModuleProps {
    user: UserProfile;
    onBack: () => void;
}

const BibleModule: React.FC<BibleModuleProps> = ({ user, onBack }) => {
    const [insight, setInsight] = useState('Tap the verse to see what it means for you!');
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);
    const [showQuiz, setShowQuiz] = useState(false);
    const [showReader, setShowReader] = useState(false);
    const [showPath, setShowPath] = useState(false);

    const verse = {
        ref: 'Joshua 1:9',
        text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
        topic: 'Courage'
    };

    const handleInsight = async () => {
        setLoading(true);
        const text = await TutorAgent.getBibleInsight(verse.text);
        setInsight(text);
        setLoading(false);
        // Log activity
        if (!user.id.startsWith('demo-')) {
            dbService.logActivity(user.id, `Studied ${verse.ref}`, 'church', 10);
        }
    };

    const saveVerse = async () => {
        if (user.id.startsWith('demo-')) {
            alert('This feature requires a real account!');
            return;
        }
        try {
            await dbService.saveVerse(user.id, verse.ref, verse.text);
            setSaved(true);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="py-10">
            {showQuiz && <BibleQuiz onClose={() => setShowQuiz(false)} />}
            {showReader && <BibleReader onClose={() => setShowReader(false)} />}
            {showPath && <BiblePath onClose={() => setShowPath(false)} />}

            <SubjectHeader title="Bible Adventure" icon="church" color="bg-blue-500" onBack={onBack} />
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 max-w-3xl mx-auto text-center space-y-10">
                <div className="flex justify-between items-center mb-4">
                    <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest">{verse.topic}</span>
                    <button onClick={() => setShowPath(true)} className="text-blue-500 font-bold text-sm flex items-center gap-1 hover:underline">
                        <span className="material-symbols-outlined text-lg">map</span>
                        My Path
                    </button>
                </div>

                <h2 className="text-3xl md:text-5xl font-black text-slate-800 leading-tight font-display cursor-pointer hover:text-blue-600 transition-colors" onClick={() => setShowReader(true)}>
                    "{verse.text}"
                </h2>
                <p className="text-xl font-bold text-slate-400">- {verse.ref}</p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <button
                        onClick={handleInsight}
                        disabled={loading}
                        className="bg-blue-500 text-white px-8 py-4 rounded-2xl font-black text-xl shadow-xl shadow-blue-200 hover:scale-105 transition-transform"
                    >
                        {loading ? 'Asking God...' : 'What does this mean?'}
                    </button>
                    <button
                        onClick={() => setShowQuiz(true)}
                        className="bg-yellow-400 text-yellow-900 px-6 py-4 rounded-2xl font-black text-xl shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined">quiz</span>
                        Quiz
                    </button>
                    <button
                        onClick={() => setShowReader(true)}
                        className="bg-slate-100 text-slate-600 px-6 py-4 rounded-2xl font-black text-xl hover:bg-slate-200 transition-transform flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined">menu_book</span>
                        Read
                    </button>
                    <button
                        onClick={saveVerse}
                        disabled={saved}
                        className={`px-6 py-4 rounded-2xl font-black text-xl shadow-xl transition-transform flex items-center gap-2 ${saved ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500 hover:bg-red-50 hover:text-red-500'}`}
                    >
                        <span className="material-symbols-outlined fill-1">{saved ? 'favorite' : 'favorite_border'}</span>
                    </button>
                </div>

                {insight && !loading && (
                    <div className="bg-blue-50 p-8 rounded-3xl border-2 border-blue-100 animate-in fade-in slide-in-from-bottom-4">
                        <div className="flex items-start gap-4 text-left">
                            <span className="material-symbols-outlined text-4xl text-blue-400">lightbulb</span>
                            <p className="text-lg font-medium text-slate-700 leading-relaxed">{insight}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BibleModule;
