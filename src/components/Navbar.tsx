
import React from 'react';
import { UserProfile, UserRole, Tier, ModuleType } from '../types';

interface NavbarProps {
  user: UserProfile;
  setActiveModule: (m: ModuleType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, setActiveModule }) => {
  const getBranding = () => {
    if (user.role === UserRole.PARENT) return { icon: 'family_restroom', text: 'DayCho Parents', color: 'text-primary' };
    if (user.role === UserRole.TUTOR) return { icon: 'auto_stories', text: 'DayCho Tutor Hub', color: 'text-primary' };
    if (user.role === UserRole.ADMIN) return { icon: 'hub', text: 'DayCho Hub', color: 'text-primary' };
    
    // Kids Tier Branding
    switch(user.tier) {
      case Tier.TIER1: return { icon: 'child_care', text: 'DayCho Kids', color: 'text-primary-tier1' };
      case Tier.TIER2: return { icon: 'explore', text: 'Adventure Hub', color: 'text-primary-tier2' };
      case Tier.TIER3: return { icon: 'school', text: 'DayCho Student', color: 'text-primary-tier3' };
      default: return { icon: 'school', text: 'DayCho', color: 'text-primary' };
    }
  };

  const brand = getBranding();

  return (
    <header className="sticky top-0 z-[100] flex items-center justify-between px-6 py-4 md:px-20 bg-white dark:bg-[#111c21] border-b-4 border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveModule('HOME')}>
        <div className={`size-10 md:size-12 rounded-xl flex items-center justify-center text-white shadow-lg bg-primary`}>
          <span className="material-symbols-outlined text-3xl">{brand.icon}</span>
        </div>
        <h2 className="text-xl md:text-2xl font-black tracking-tight hidden sm:block">{brand.text}</h2>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        {user.role === UserRole.CHILD && (
          <>
            <button 
              onClick={() => setActiveModule('BADGES')}
              className="flex items-center gap-2 bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-full border-2 border-purple-200 transition-all hidden sm:flex"
            >
              <span className="material-symbols-outlined text-purple-500 fill-1">military_tech</span>
            </button>
            <div className="flex items-center gap-3 bg-yellow-50 dark:bg-yellow-900/10 px-4 py-2 rounded-full border-2 border-yellow-200">
              <span className="material-symbols-outlined text-yellow-500 fill-1">star</span>
              <span className="text-lg md:text-xl font-black text-yellow-700 dark:text-yellow-400">{user.stars}</span>
            </div>
          </>
        )}

        <div 
          onClick={() => setActiveModule('PROFILE')}
          className="flex items-center gap-3 bg-primary/10 p-1 pr-4 rounded-full border-2 border-primary cursor-pointer hover:bg-primary/20 transition-all"
        >
          <div 
            className="size-10 md:size-12 rounded-full bg-cover border-2 border-white shadow-sm"
            style={{ backgroundImage: `url(${user.avatar})` }}
          />
          <div className="hidden md:flex flex-col">
            <span className="font-bold text-sm">Hi, {user.name}!</span>
            <span className="text-[10px] uppercase font-black opacity-50">{user.tier || user.role}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
