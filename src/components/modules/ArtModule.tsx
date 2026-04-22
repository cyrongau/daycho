import React, { useState } from 'react';
import SubjectHeader from '../common/SubjectHeader';
import Whiteboard from '../Whiteboard';

interface ArtModuleProps {
    onBack: () => void;
}

const ArtModule: React.FC<ArtModuleProps> = ({ onBack }) => {
    const [brushColor, setBrushColor] = useState('#13c8ec');

    return (
        <div className="py-10">
            <SubjectHeader title="Art Studio" icon="palette" color="bg-pink-500" onBack={onBack} />
            <div className="space-y-8">
                <div className="flex gap-4 mb-4">
                    {['#13c8ec', '#9333ea', '#db2777', '#f59e0b', '#10b981', '#000000'].map(c => (
                        <button
                            key={c}
                            onClick={() => setBrushColor(c)}
                            className={`size-10 rounded-full border-4 ${brushColor === c ? 'border-slate-800 scale-110' : 'border-white'} shadow-sm transition-all`}
                            style={{ backgroundColor: c }}
                        />
                    ))}
                </div>
                <Whiteboard className="h-[500px]" color={brushColor} />
            </div>
        </div>
    );
};

export default ArtModule;
