import React from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { UserProfile } from '../types';
import AdminOverview from '../components/modules/admin/AdminOverview';
import UserManagement from '../components/modules/admin/UserManagement';
import ContentModeration from '../components/modules/admin/ContentModeration';

import AdminTalentManager from '../components/modules/admin/TalentManager';

interface AdminDashboardProps {
   user: UserProfile;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
   const navigate = useNavigate();
   const location = useLocation();

   const isActive = (path: string) => location.pathname.includes(path);

   const menuItems = [
      { label: 'Overview', icon: 'dashboard', path: '' },
      { label: 'User Management', icon: 'group', path: 'users' },
      { label: 'Content Moderation', icon: 'gavel', path: 'moderation' },
      { label: 'Talent Auditions', icon: 'star', path: 'talent' },
      { label: 'AI Analytics', icon: 'memory', path: 'analytics' },
      { label: 'System Health', icon: 'monitor_heart', path: 'health' }
   ];

   return (
      <div className="flex bg-[#111c21] min-h-[calc(100vh-80px)] text-white">
         <aside className="w-64 border-r border-slate-800 p-6 space-y-6 hidden md:block">
            <nav className="space-y-1">
               {menuItems.map((item) => (
                  <div
                     key={item.label}
                     onClick={() => navigate(item.path)}
                     className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all ${(item.path === '' && location.pathname === '/admin') || (item.path !== '' && isActive(item.path))
                        ? 'bg-primary/10 text-primary'
                        : 'text-slate-400 hover:bg-slate-800'
                        }`}
                  >
                     <span className="material-symbols-outlined">{item.icon}</span>
                     <span className="text-sm font-medium">{item.label}</span>
                  </div>
               ))}
            </nav>
            <button className="w-full bg-primary text-slate-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2">
               <span className="material-symbols-outlined text-sm">support_agent</span>
               Support System
            </button>
         </aside>

         <main className="flex-1 p-6 md:p-10 overflow-y-auto space-y-8 custom-scrollbar">
            <Routes>
               <Route path="/" element={<AdminOverview />} />
               <Route path="users" element={<UserManagement />} />
               <Route path="moderation" element={<ContentModeration />} />
               <Route path="talent" element={<AdminTalentManager />} />
               {/* Placeholders */}
               <Route path="analytics" element={<div className="p-10 text-center text-slate-400 font-bold">AI Analytics Module Coming Soon</div>} />
               <Route path="health" element={<div className="p-10 text-center text-slate-400 font-bold">System Health Module Coming Soon</div>} />

               <Route path="*" element={<Navigate to="/admin" replace />} />
            </Routes>
         </main>
      </div>
   );
};

export default AdminDashboard;
