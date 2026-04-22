import React, { useState } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { UserProfile, ModuleType } from '../types';
import LiveClassroom from '../components/LiveClassroom';
import TutorChat from '../components/TutorChat';

// Imported Modules
import HomeModule from '../components/modules/HomeModule';
import StatsModule from '../components/modules/StatsModule';
import TasksModule from '../components/modules/TasksModule';
import LifeSkillsModule from '../components/modules/LifeSkillsModule';
import MathModule from '../components/modules/MathModule';
import LanguageModule from '../components/modules/LanguageModule';
import ArtModule from '../components/modules/ArtModule';
import BibleModule from '../components/modules/BibleModule';
import MusicModule from '../components/modules/MusicModule';
import SocialModule from '../components/modules/SocialModule';
import TalentModule from '../components/modules/TalentModule';
import RewardsModule from '../components/modules/RewardsModule';
import ProfileModule from '../components/modules/ProfileModule';
import BadgesModule from '../components/modules/BadgesModule';

interface KidDashboardProps {
  user: UserProfile;
}

const KidDashboard: React.FC<KidDashboardProps> = ({ user }) => {
  const navigate = useNavigate();
  const [showChat, setShowChat] = useState(false);

  const handleModuleChange = (module: ModuleType) => {
    if (module === 'HOME') navigate('/kid');
    else navigate(module.toLowerCase());
  };

  const goHome = () => navigate('/kid');

  return (
    <div className="max-w-[1200px] mx-auto px-6 pb-24">
      <TutorChat user={user} isOpen={showChat} onClose={() => setShowChat(false)} />

      {/* Floating Chat Button */}
      {!showChat && (
        <button
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-full shadow-2xl shadow-indigo-500/30 hover:scale-110 transition-transform animate-bounce-subtle"
        >
          <span className="material-symbols-outlined text-3xl">smart_toy</span>
        </button>
      )}

      {/* Modules */}
      <Routes>
        <Route path="/" element={<HomeModule user={user} setActiveModule={handleModuleChange} />} />
        <Route path="tasks" element={<TasksModule onBack={goHome} setActiveModule={handleModuleChange} />} />
        <Route path="life_skills" element={<LifeSkillsModule user={user} onBack={goHome} />} />
        <Route path="stats" element={<StatsModule user={user} onBack={goHome} setActiveModule={handleModuleChange} />} />
        <Route path="math" element={<MathModule user={user} onBack={goHome} />} />
        <Route path="art" element={<ArtModule onBack={goHome} />} />
        <Route path="bible" element={<BibleModule user={user} onBack={goHome} />} />
        <Route path="language" element={<LanguageModule user={user} onBack={goHome} />} />
        <Route path="music" element={<MusicModule onBack={goHome} />} />
        <Route path="social" element={<SocialModule onBack={goHome} />} />
        <Route path="talent" element={<TalentModule onBack={goHome} />} />
        <Route path="rewards" element={<RewardsModule user={user} onBack={goHome} />} />
        <Route path="profile" element={<ProfileModule user={user} onBack={goHome} setActiveModule={handleModuleChange} />} />
        <Route path="badges" element={<BadgesModule onBack={goHome} />} />
        <Route path="live_session" element={<LiveClassroom user={user} onExit={goHome} />} />
        <Route path="*" element={<Navigate to="/kid" replace />} />
      </Routes>
    </div>
  );
};

export default KidDashboard;
