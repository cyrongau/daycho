
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, UserRole, Tier } from '../types';
import Whiteboard from './Whiteboard';

interface LiveClassroomProps {
  user: UserProfile;
  onExit: () => void;
}

const LiveClassroom: React.FC<LiveClassroomProps> = ({ user, onExit }) => {
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [brushColor, setBrushColor] = useState('#13c8ec');
  const [chatMessages, setChatMessages] = useState([
    { role: 'Tutor', text: 'Welcome to our session, Leo! Ready to learn about geometry?', time: '10:00 AM' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCamOn && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: isMicOn })
        .then(stream => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch(err => console.error("Error accessing camera:", err));
    } else if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, [isCamOn, isMicOn]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setChatMessages([...chatMessages, { role: user.name, text: inputValue, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInputValue('');
  };

  const isTutor = user.role === 'TUTOR';
  const isParent = user.role === 'PARENT'; // Parents are monitors by default for drop-ins

  useEffect(() => {
    // If parent/monitor, force mic and cam off
    if (isParent) {
      setIsMicOn(false);
      setIsCamOn(false);
    }
  }, [isParent]);

  return (
    <div className="fixed inset-0 z-[200] bg-[#0d191b] flex flex-col overflow-hidden animate-in fade-in duration-500">
      {/* Monitoring Overlay Banner */}
      {isParent && (
        <div className="bg-indigo-600 w-full py-1 text-center text-white text-xs font-black uppercase tracking-widest z-50">
          👁️ Monitoring Mode Active (Anonymous)
        </div>
      )}
      {/* Header */}
      <header className="bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="bg-primary/20 p-2 rounded-xl border border-primary/30">
            <span className="material-symbols-outlined text-primary">live_tv</span>
          </div>
          <div>
            <h2 className="text-white font-black text-lg">Geometry Adventure with Mrs. Sarah</h2>
            <p className="text-primary text-xs font-bold uppercase tracking-widest">Live • Session #241</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-full">
            <div className="size-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-500 text-xs font-black uppercase">Recording</span>
          </div>
          <button
            onClick={onExit}
            className="bg-white/10 hover:bg-red-500 text-white p-2 rounded-xl transition-all"
          >
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Video & Tools */}
        <div className="w-80 border-r border-white/10 bg-white/5 flex flex-col p-6 gap-6">
          {/* Local Video */}
          <div className="aspect-video bg-slate-900 rounded-3xl overflow-hidden relative shadow-2xl border-2 border-white/10">
            {isCamOn ? (
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                <span className="material-symbols-outlined text-white/20 text-5xl">videocam_off</span>
                <p className="text-white/20 text-[10px] font-black uppercase">Camera Off</p>
              </div>
            )}
            <div className="absolute bottom-3 left-3 px-3 py-1 bg-black/60 backdrop-blur rounded-lg text-white text-[10px] font-black uppercase tracking-widest">
              You ({user.name})
            </div>
          </div>

          {/* Remote Video (Tutor/Student) */}
          <div className="aspect-video bg-slate-800 rounded-3xl overflow-hidden relative shadow-2xl border-2 border-white/10 group">
            <img
              src={isTutor ? "https://lh3.googleusercontent.com/aida-public/AB6AXuAtgAmlLPNAmMDfYs3wlFmSfqkk_tXO9hGyMaF_-NleLKZXG8UfhRu1fWX2-9kBXiMTNqhWxFQTWZuuq_KN--L8n7adhyh0Cr1TVBObc9lwsIPHrDlqXQQN3TpQSAfxl_weYD0ss3K3q77zzgi5LKs2fEd5fVhWNSq8EzCSWeq-oX42OGa-Q5KJlrQp5YlTTKoS6cvfxvKVoDLyk77lpoc7yTKDhncu_whcxrFZBgnnRU497-TY0AWk-WDAsOJoJThW_0TRpZkASs8" : "https://lh3.googleusercontent.com/aida-public/AB6AXuDkgjkLGAvGCWoUWAeSbzM0jtxv0J2SE4Lw5HV6v3n6nSKau9eXQmyMBkQo-_ud5BpwsCoow8i8eXFeNj9ExDgycOC7kW6bP63RyYG7DMP3OxRn2JUH15nC7BUyzh5NkAscOoRg7voEw5a-jnacAlGwicDQRQLklvaMC2q2aoqR70ZrSw2JWBL6LCF0GDjq3x9ibkiOcccT-zNQBNwirrfs60G0OY7WLa0V6lLS6aTYh1Y4JN8SR-B3qjiRtgTGlZUQcnnbe2NLPSk"}
              className="w-full h-full object-cover grayscale-[0.2]"
              alt="Participant"
            />
            <div className="absolute bottom-3 left-3 px-3 py-1 bg-primary/80 backdrop-blur rounded-lg text-white text-[10px] font-black uppercase tracking-widest">
              {isTutor ? "Student: Leo" : "Tutor: Mrs. Sarah"}
            </div>
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-green-500 size-2 rounded-full shadow-[0_0_10px_#22c55e]" />
            </div>
          </div>

          {/* Media Controls */}
          {!isParent && (
            <div className="mt-auto grid grid-cols-2 gap-4">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-4 rounded-2xl flex flex-col items-center gap-1 transition-all ${isMicOn ? 'bg-white/10 text-white' : 'bg-red-500 text-white shadow-lg shadow-red-500/20'}`}
              >
                <span className="material-symbols-outlined">{isMicOn ? 'mic' : 'mic_off'}</span>
                <span className="text-[10px] font-black uppercase">Mic</span>
              </button>
              <button
                onClick={() => setIsCamOn(!isCamOn)}
                className={`p-4 rounded-2xl flex flex-col items-center gap-1 transition-all ${isCamOn ? 'bg-white/10 text-white' : 'bg-red-500 text-white shadow-lg shadow-red-500/20'}`}
              >
                <span className="material-symbols-outlined">{isCamOn ? 'videocam' : 'videocam_off'}</span>
                <span className="text-[10px] font-black uppercase">Video</span>
              </button>
            </div>
          )}
          {isParent && (
            <div className="mt-auto p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
              <p className="text-white/40 text-[10px] font-black uppercase">Controls Disabled</p>
            </div>
          )}
        </div>

        {/* Center: Shared Whiteboard */}
        <div className="flex-1 bg-white/5 p-8 flex flex-col gap-6 relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/20 px-3 py-1 rounded-full text-primary text-[10px] font-black uppercase">Shared Canvas</div>
              <h3 className="text-white/60 font-bold text-sm">Anyone can draw!</h3>
            </div>
            <div className="flex items-center gap-4 bg-white/10 p-2 rounded-2xl backdrop-blur-lg">
              {['#13c8ec', '#facc15', '#f43f5e', '#ffffff'].map(c => (
                <button
                  key={c}
                  onClick={() => setBrushColor(c)}
                  className={`size-8 rounded-full border-2 transition-all ${brushColor === c ? 'border-white scale-110' : 'border-transparent'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <Whiteboard
            color={brushColor}
            lineWidth={6}
            className="flex-1 border-white/10 shadow-3xl bg-slate-50/5"
          />

          {/* Hand Raise Overlay for Students */}
          {!isTutor && (
            <button className="absolute bottom-12 right-12 size-20 bg-amber-500 text-white rounded-full shadow-[0_8px_0_#d97706] hover:-translate-y-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">front_hand</span>
            </button>
          )}
        </div>

        {/* Right Side: Chat & AI */}
        <div className="w-80 border-l border-white/10 bg-white/5 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h3 className="text-white font-black text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">forum</span>
              Class Chat
            </h3>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === user.name ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black text-white/40 uppercase">{msg.role}</span>
                  <span className="text-[10px] text-white/20">{msg.time}</span>
                </div>
                <div className={`px-4 py-2 rounded-2xl text-sm ${msg.role === user.name ? 'bg-primary text-slate-900 font-bold rounded-tr-none' : 'bg-white/10 text-white rounded-tl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* AI Helper Bar */}
          <div className="mx-4 mb-4 p-4 bg-primary/10 rounded-2xl border border-primary/20 flex gap-3 animate-pulse">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
            <div>
              <p className="text-[10px] font-black text-primary uppercase">Tutor Bot Insights</p>
              <p className="text-[10px] text-white/60 leading-tight">Leo seems to be excelling at identifying vertices! Encouragement recommended.</p>
            </div>
          </div>

          <form onSubmit={handleSendMessage} className="p-6 bg-white/5 flex gap-2">
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type message..."
              className="flex-1 bg-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:ring-2 ring-primary transition-all"
            />
            <button type="submit" className="bg-primary text-slate-900 p-2 rounded-xl hover:scale-105 transition-all">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LiveClassroom;
