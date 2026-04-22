import React, { useState } from 'react';
import { UserRole, Tier, UserProfile } from '../types';
import { useAuth } from '../contexts/AuthProvider';

import { useToast } from '../components/common/ToastContext';

const AuthPages: React.FC = () => {
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const { signInWithEmail, mockLogin } = useAuth();

  const [view, setView] = useState<'LANDING' | 'KID_PICKER' | 'KID_PIN' | 'ADULT_AUTH'>('LANDING');
  const [role, setRole] = useState<UserRole>(UserRole.PARENT);
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [selectedKid, setSelectedKid] = useState<UserProfile | null>(null);
  const { showToast } = useToast();

  const kids: UserProfile[] = [
    {
      id: 'k1',
      name: 'Leo',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Leo',
      role: UserRole.CHILD,
      tier: Tier.TIER1,
      stars: 120,
      coins: 450,
      streak: 5,
      pin: '1234',
      parents: [],
      family: [],
      skills: { math: 80, language: 70, art: 90, bible: 60, music: 50, lifeSkills: 40 },
      groups: [],
      tutor: { id: 't1', name: 'Dr. Smith', avatar: '', specialty: 'General' }
    },
    {
      id: 'k2',
      name: 'Maya',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
      role: UserRole.CHILD,
      tier: Tier.TIER2,
      stars: 340,
      coins: 1200,
      streak: 12,
      pin: '5678',
      parents: [],
      family: [],
      skills: { math: 60, language: 90, art: 80, bible: 70, music: 90, lifeSkills: 80 },
      groups: [],
      tutor: { id: 't1', name: 'Dr. Smith', avatar: '', specialty: 'General' }
    }
  ];


  const handlePinInput = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin === selectedKid?.pin) {
        mockLogin(UserRole.CHILD);
      } else if (newPin.length === 4) {
        setTimeout(() => setPin(''), 500);
      }
    }
  };

  const handleAdultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (email.startsWith('demo')) {
        await mockLogin(role);
      } else {
        await signInWithEmail(email, role);
      }
    } catch (err) {
      showToast('Login failed. Please try again.', 'error');
    }
  };

  if (view === 'LANDING') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-primary to-blue-600 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] size-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] size-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />

        <div className="bg-white/10 backdrop-blur-xl p-8 md:p-12 rounded-[3.5rem] shadow-2xl border border-white/20 text-center max-w-4xl w-full z-10">
          <div className="size-24 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl animate-bubble">
            <span className="material-symbols-outlined text-primary text-6xl">school</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">DayCho</h1>
          <p className="text-white/80 text-xl font-medium mb-12 max-w-lg mx-auto leading-relaxed">The smart educational ecosystem for young explorers, caring parents, and expert tutors.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <button
              onClick={() => setView('KID_PICKER')}
              className="group bg-white text-primary p-6 rounded-3xl font-black text-2xl shadow-xl hover:scale-[1.03] transition-all flex flex-col items-center gap-2"
            >
              <span className="material-symbols-outlined text-4xl group-hover:rotate-12 transition-transform">rocket_launch</span>
              🚀 Kid Mode
            </button>
            <button
              onClick={() => setView('ADULT_AUTH')}
              className="group bg-primary-dark/40 backdrop-blur-md text-white p-6 rounded-3xl font-black text-2xl border border-white/10 hover:bg-primary-dark/60 transition-all flex flex-col items-center gap-2"
            >
              <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">supervisor_account</span>
              Adult Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'KID_PICKER') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-display">
        <h1 className="text-4xl md:text-5xl font-black mb-16 text-slate-800 tracking-tight">Who is learning today?</h1>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 max-w-5xl">
          {kids.map(kid => (
            <div
              key={kid.id}
              onClick={() => { setSelectedKid(kid); setView('KID_PIN'); }}
              className="group cursor-pointer text-center space-y-6"
            >
              <div className="size-40 md:size-48 rounded-full border-8 border-white shadow-2xl overflow-hidden group-hover:scale-110 group-hover:border-primary transition-all duration-500 relative">
                <img src={kid.avatar} className="w-full h-full object-cover" alt={kid.name} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-700">{kid.name}</h3>
                <span className="text-xs font-black uppercase text-slate-300 tracking-widest">{kid.tier}</span>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={() => setView('LANDING')}
          className="mt-20 flex items-center gap-2 text-slate-400 font-bold hover:text-primary transition-all px-6 py-3 bg-white rounded-full shadow-sm"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back to Selection
        </button>
      </div>
    );
  }

  if (view === 'KID_PIN') {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 font-display text-white relative overflow-hidden">
        <img src={selectedKid?.avatar} className="size-32 md:size-40 rounded-full border-8 border-white mb-8 shadow-2xl z-10" alt="Selected Kid" />
        <h2 className="text-4xl font-black mb-10 z-10">Hi {selectedKid?.name}, enter your PIN!</h2>

        <div className="flex gap-6 mb-12 z-10">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={`size-8 rounded-full border-4 border-white transition-all duration-300 ${pin.length > i ? 'bg-white scale-125 shadow-[0_0_15px_white]' : 'bg-transparent'}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-xs w-full z-10">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'X'].map(key => (
            <button
              key={key}
              onClick={() => {
                if (key === 'C') setPin('');
                else if (key === 'X') setView('KID_PICKER');
                else handlePinInput(key);
              }}
              className="aspect-square rounded-3xl bg-white/20 hover:bg-white/40 active:scale-90 text-3xl font-black transition-all flex items-center justify-center backdrop-blur-md border border-white/10"
            >
              {key === 'X' ? <span className="material-symbols-outlined text-3xl">backspace</span> : key}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-100/50">
      <div className="max-w-md w-full bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-500">
        <div className="flex justify-between items-start mb-10">
          <div>
            <h2 className="text-4xl font-black mb-2 tracking-tight">{isLogin ? 'Welcome Back' : 'Join DayCho'}</h2>
            <p className="text-slate-400 font-medium">{isLogin ? 'Access your dashboard' : 'Start your family journey'}</p>
          </div>
          <button onClick={() => setView('LANDING')} className="text-slate-300 hover:text-slate-500 transition-colors">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        <form className="space-y-6" onSubmit={handleAdultSubmit}>
          {!isLogin && (
            <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => setRole(UserRole.PARENT)}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${role === UserRole.PARENT ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Parent
              </button>
              <button
                type="button"
                onClick={() => setRole(UserRole.TUTOR)}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all ${role === UserRole.TUTOR ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Tutor
              </button>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 ml-2">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 outline-none focus:border-primary focus:bg-white transition-all text-lg font-medium"
              placeholder="parent@example.com"
            />
          </div>

          <button className="w-full bg-primary text-white py-6 rounded-2xl font-black text-xl shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all mt-4">
            {isLogin ? 'Send Login Link' : 'Create Account'}
          </button>

          {isLogin && (
            <button
              type="button"
              onClick={() => mockLogin(role)}
              className="w-full bg-slate-800 text-white py-4 rounded-2xl font-black text-sm shadow-xl hover:bg-slate-900 transition-all mt-2 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-xl">bug_report</span>
              Dev Login (Mock)
            </button>
          )}
        </form>

        <div className="mt-6 text-center">
          <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-slate-400 font-bold hover:text-primary transition-colors text-sm">
            {isLogin ? "New to DayCho? Create Account" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPages;
