import React from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { UserProfile } from '../types';
import ParentOverview from '../components/modules/parent/ParentOverview';
import ScreenTime from '../components/modules/parent/ScreenTime';
import ParentAssignments from './parent/ParentAssignments';

interface ParentDashboardProps {
   user: UserProfile;
}

const ParentDashboard: React.FC<ParentDashboardProps> = ({ user }) => {
   const navigate = useNavigate();
   const location = useLocation();

   // Only show active state if the path ends with the item label (roughly)
   const isActive = (path: string) => location.pathname.includes(path);

   const menuItems = [
      { label: 'Overview', icon: 'dashboard', path: '' }, // Root path
      { label: 'Profiles', icon: 'face', path: 'profiles' },
      { label: 'Assignments', icon: 'checklist', path: 'assignments' },
      { label: 'Screen Time', icon: 'timer', path: 'screen-time' },
      { label: 'Reports', icon: 'bar_chart', path: 'reports' }
   ];

   return (
      <div className="flex min-h-[calc(100vh-80px)]">
         <aside className="w-64 border-r bg-white p-6 space-y-8 flex flex-col justify-between hidden md:flex">
            <div className="space-y-1">
               {menuItems.map((item) => (
                  <div
                     key={item.label}
                     onClick={() => navigate(item.path)}
                     className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${(item.path === '' && location.pathname === '/parent') || (item.path !== '' && isActive(item.path))
                        ? 'bg-primary text-white font-bold shadow-lg shadow-primary/20'
                        : 'text-slate-500 hover:bg-slate-50 font-medium'
                        }`}
                  >
                     <span className="material-symbols-outlined">{item.icon}</span>
                     <span className="text-sm">{item.label}</span>
                  </div>
               ))}
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Support</p>
               <button className="flex items-center gap-2 text-primary font-bold text-sm">
                  <span className="material-symbols-outlined text-sm">forum</span>
                  Talk to Tutor
               </button>
            </div>
         </aside>

         <main className="flex-1 p-6 md:p-10 bg-slate-50 overflow-y-auto">
            <Routes>
               <Route path="/" element={<ParentOverview />} />
               <Route path="screen-time" element={<ScreenTime />} />

               {/* Placeholders for links that don't have components yet */}
               <Route path="profiles" element={<div className="p-10 text-center text-slate-400 font-bold">Profiles Module Coming Soon</div>} />

               <Route path="assignments" element={<ParentAssignments />} />
               <Route path="reports" element={<div className="p-10 text-center text-slate-400 font-bold">Reports Module Coming Soon</div>} />

               <Route path="*" element={<Navigate to="/parent" replace />} />
            </Routes>
         </main>
      </div>
   );
};

export default ParentDashboard;
