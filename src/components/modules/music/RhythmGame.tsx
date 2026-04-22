import React, { useState, useEffect, useRef } from 'react';

interface RhythmGameProps {
    onClose: () => void;
}

const RhythmGame: React.FC<RhythmGameProps> = ({ onClose }) => {
    const [score, setScore] = useState(0);
    const [gameRunning, setGameRunning] = useState(false);
    const [notes, setNotes] = useState<{ id: number, col: number, top: number }[]>([]);
    const requestRef = useRef<number>();
    const noteSpeed = 5;

    useEffect(() => {
        if (gameRunning) {
            const spawnInterval = setInterval(() => {
                setNotes(prev => [...prev, { id: Date.now(), col: Math.floor(Math.random() * 4), top: -50 }]);
            }, 1000); // Spawn note every second

            const gameLoop = () => {
                setNotes(prev => {
                    const nextNotes = prev.map(n => ({ ...n, top: n.top + noteSpeed }));
                    // Filter out notes that fell off screen
                    return nextNotes.filter(n => n.top < 600);
                });
                requestRef.current = requestAnimationFrame(gameLoop);
            };
            requestRef.current = requestAnimationFrame(gameLoop);

            return () => {
                clearInterval(spawnInterval);
                if (requestRef.current) cancelAnimationFrame(requestRef.current);
            };
        }
    }, [gameRunning]);

    const handleTap = (colIndex: number) => {
        // Check for hits
        setNotes(prev => {
            const hitNote = prev.find(n => n.col === colIndex && n.top > 450 && n.top < 550);
            if (hitNote) {
                setScore(s => s + 10);
                return prev.filter(n => n.id !== hitNote.id); // Remove hit note
            }
            return prev;
        });

        // Add visual feedback class logic here ideally
    };

    return (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 h-[600px] rounded-[2rem] border-4 border-emerald-500 relative overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.3)]">

                {/* Header */}
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
                    <div>
                        <h3 className="text-emerald-400 font-black text-2xl uppercase italic">Gospel Groove</h3>
                        <p className="text-white text-sm font-bold">Song: "This Little Light"</p>
                    </div>
                    <div className="text-right">
                        <div className="text-4xl font-black text-white">{score}</div>
                        <div className="text-emerald-500 text-xs font-black uppercase">Points</div>
                    </div>
                </div>

                {/* Game Over / Start Overlay */}
                {!gameRunning && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
                        <button
                            onClick={() => setGameRunning(true)}
                            className="bg-emerald-500 text-white px-10 py-5 rounded-3xl font-black text-2xl shadow-[0_10px_0_#059669] active:shadow-none active:translate-y-2 transition-all"
                        >
                            PLAY NOW
                        </button>
                        <button onClick={onClose} className="mt-8 text-white/50 font-bold hover:text-white">Exit Game</button>
                    </div>
                )}

                {/* Tracks */}
                <div className="absolute inset-0 grid grid-cols-4 px-4">
                    {[0, 1, 2, 3].map(i => (
                        <div key={i} className="border-r border-white/5 last:border-0 relative h-full">
                            {/* Hit Line */}
                            <div className="absolute bottom-10 left-2 right-2 h-20 border-2 border-white/20 rounded-xl" />

                            {/* Tap Button */}
                            <button
                                className="absolute bottom-4 left-2 right-2 h-24 bg-gradient-to-t from-emerald-900 to-transparent border-b-4 border-emerald-500 rounded-b-xl opacity-50 active:opacity-100 transition-opacity"
                                onMouseDown={() => handleTap(i)}
                            />
                        </div>
                    ))}
                </div>

                {/* Notes */}
                {notes.map(note => (
                    <div
                        key={note.id}
                        className="absolute w-[20%] h-12 bg-white rounded-xl shadow-[0_0_20px_white]"
                        style={{
                            left: `${4 + (note.col * 25)}%`, // 4% padding + col width
                            top: note.top,
                            width: '17%' // Slight adjustment for padding
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default RhythmGame;
