import React, { useState } from 'react';

interface BibleQuizProps {
    onClose: () => void;
}

const QUESTIONS = [
    { q: "Who built the ark?", options: ["Moses", "Noah", "David", "Paul"], ans: "Noah" },
    { q: "How many disciples did Jesus have?", options: ["3", "10", "12", "7"], ans: "12" },
    { q: "Who killed Goliath?", options: ["Saul", "Jonathan", "David", "Samson"], ans: "David" },
];

const BibleQuiz: React.FC<BibleQuizProps> = ({ onClose }) => {
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [feedback, setFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);

    const handleAnswer = (option: string) => {
        if (option === QUESTIONS[currentQ].ans) {
            setScore(s => s + 1);
            setFeedback('CORRECT');
        } else {
            setFeedback('WRONG');
        }

        setTimeout(() => {
            setFeedback(null);
            if (currentQ < QUESTIONS.length - 1) {
                setCurrentQ(c => c + 1);
            } else {
                setFinished(true);
            }
        }, 1000);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-2xl shadow-2xl animate-in zoom-in-95">
                {finished ? (
                    <div className="text-center space-y-6">
                        <div className="size-32 bg-yellow-400 rounded-full mx-auto flex items-center justify-center text-white shadow-xl animate-bounce">
                            <span className="material-symbols-outlined text-6xl">emoji_events</span>
                        </div>
                        <h2 className="text-3xl font-black text-slate-800">Quiz Complete!</h2>
                        <p className="text-xl font-bold text-slate-500">You scored {score}/{QUESTIONS.length}</p>
                        <button onClick={onClose} className="bg-blue-500 text-white px-8 py-3 rounded-xl font-black text-lg hover:bg-blue-600">Close</button>
                    </div>
                ) : (
                    <div className="space-y-8">
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-black text-blue-500 uppercase tracking-widest">Question {currentQ + 1}/{QUESTIONS.length}</h2>
                            <button onClick={onClose} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <h3 className="text-3xl font-black text-slate-800 leading-tight">{QUESTIONS[currentQ].q}</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {QUESTIONS[currentQ].options.map(opt => (
                                <button
                                    key={opt}
                                    onClick={() => handleAnswer(opt)}
                                    className="p-6 rounded-2xl border-2 border-slate-100 font-black text-lg text-slate-600 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 transition-all text-left"
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>

                        {feedback && (
                            <div className={`p-4 rounded-xl text-center font-black text-white animate-in zoom-in ${feedback === 'CORRECT' ? 'bg-green-500' : 'bg-red-500'}`}>
                                {feedback === 'CORRECT' ? '🎉 Great Job!' : '❌ Try again next time!'}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BibleQuiz;
