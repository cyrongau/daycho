import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../../../types';
import LiveClassroom from '../../LiveClassroom';

interface TutorLiveSessionProps {
    user: UserProfile;
}

const TutorLiveSession: React.FC<TutorLiveSessionProps> = ({ user }) => {
    const navigate = useNavigate();
    const [isStarted, setIsStarted] = React.useState(false);

    if (isStarted) {
        return <LiveClassroom user={user} onExit={() => { setIsStarted(false); navigate('/tutor'); }} />;
    }

    return (
        <div className="h-full flex flex-col items-center justify-center gap-8 animate-in zoom-in-95 duration-500 text-center min-h-[60vh]">
            <div className="size-48 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-[100px] animate-pulse">video_camera_front</span>
            </div>
            <h2 className="text-3xl font-black">Ready for your Live Session?</h2>
            <p className="text-slate-500 max-w-md">Your students are waiting for you in the virtual classroom. Click below to start the recording and whiteboard.</p>
            <button
                onClick={() => setIsStarted(true)}
                className="bg-primary text-white px-12 py-5 rounded-[2rem] font-black text-2xl shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
            >
                Start Classroom
            </button>
        </div>
    );
};

export default TutorLiveSession;
