import React from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { UserProfile } from '../types';
import TutorOverview from '../components/modules/tutor/TutorOverview';
import TutorLiveSession from '../components/modules/tutor/TutorLiveSession';
import StudentGroups from '../components/modules/tutor/StudentGroups';
import TutorResources from '../components/modules/tutor/TutorResources';

interface TutorDashboardProps {
   user: UserProfile;
}

const TutorDashboard: React.FC<TutorDashboardProps> = ({ user }) => {
   const navigate = useNavigate();
   const location = useLocation();

   const isActive = (path: string) => location.pathname.includes(path);

   const menuItems = [
      { label: 'Overview', icon: 'dashboard', path: '' },
      { label: 'Student Groups', icon: 'group', path: 'groups' },
      { label: 'Live Session', icon: 'video_camera_front', path: 'live' },
      { label: 'Resources', icon: 'auto_stories', path: 'resources' },
      { label: 'Analytics', icon: 'analytics', path: 'analytics' }
   ];

   return (
      <div className="flex min-h-[calc(100vh-80px)]">
         <aside className="w-64 border-r bg-white p-6 flex flex-col justify-between hidden md:flex">
            <nav className="space-y-1">
               {menuItems.map((item) => (
                  <div
                     key={item.label}
                     onClick={() => navigate(item.path)}
                     className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${(item.path === '' && location.pathname === '/tutor') || (item.path !== '' && isActive(item.path))
                        ? 'bg-primary text-white font-bold shadow-lg shadow-primary/20'
                        : 'text-slate-500 hover:bg-slate-50 font-medium'
                        }`}
                  >
                     <span className="material-symbols-outlined">{item.icon}</span>
                     <span className="text-sm">{item.label}</span>
                  </div>
               ))}
            </nav>
            <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
               <div className="flex items-center gap-3 mb-3">
                  <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
                     <span className="material-symbols-outlined text-sm">notifications</span>
                  </div>
                  <span className="text-xs font-black text-primary">Tutor Bot Alert</span>
               </div>
               <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                  Leo is struggling with multiplication. Consider a focus session tomorrow.
               </p>
            </div>
         </aside>

         <main className="flex-1 p-6 md:p-10 bg-[#f8fbfc] overflow-y-auto space-y-10">
            <Routes>
               <Route path="/" element={<TutorOverview />} />
               <Route path="live" element={<TutorLiveSession user={user} />} />

               {/* Placeholders */}

               <Route path="groups" element={<StudentGroups />} />
               <Route path="resources" element={<TutorResources />} />
               <Route path="analytics" element={<div className="p-10 text-center text-slate-400 font-bold">Analytics Module Coming Soon</div>} />

               <Route path="*" element={<Navigate to="/tutor" replace />} />
            </Routes>
         </main>
      </div>
   );
};

export default TutorDashboard;
