import React, { useState } from 'react';
import { ICONS } from '../constants';
import { Notification } from '../types';
import NotificationsPanel from './NotificationsPanel';

interface NavbarProps {
  currentView: string;
  onChangeView: (view: string) => void;
  userAvatar?: string;
  notifications?: Notification[];
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onChangeView, userAvatar, notifications = [] }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { id: 'feed', icon: <ICONS.Home size={24} />, label: 'Accueil' },
    { id: 'network', icon: <ICONS.Users size={24} />, label: 'Réseau' },
    { id: 'studio', icon: <ICONS.Video size={24} />, label: 'Studio Vidéo' },
    { id: 'assistant', icon: <ICONS.Map size={24} />, label: 'Assistant' },
    { id: 'messages', icon: <ICONS.MessageSquare size={24} />, label: 'Messages' },
    { id: 'profile', icon: <ICONS.User size={24} />, label: 'Profil' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 bg-white border-r h-screen fixed left-0 top-0 z-30">
        <div className="p-6 border-b flex items-center gap-2">
           <div className="bg-blue-600 p-2 rounded-lg">
             <ICONS.Award className="text-white" size={24} />
           </div>
           <span className="text-xl font-bold text-blue-900">DriveConnect</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                currentView === item.id 
                  ? 'bg-blue-50 text-blue-600 font-semibold' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-gray-50">
             <img 
               src={userAvatar || "https://picsum.photos/200/200"} 
               alt="User" 
               className="w-10 h-10 rounded-full border border-gray-200"
             />
             <div className="flex-1 min-w-0">
               <p className="text-sm font-medium text-gray-900 truncate">Mon Compte</p>
               <p className="text-xs text-green-500">En ligne</p>
             </div>
          </div>
        </div>
      </div>

      {/* Mobile Top Bar (for notifications) */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b h-14 flex items-center justify-between px-4 z-30">
         <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
               <ICONS.Award className="text-white" size={18} />
            </div>
            <span className="font-bold text-blue-900">DriveConnect</span>
         </div>
         <div className="relative">
             <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 relative">
               <ICONS.Bell size={20} className="text-gray-600" />
               {unreadCount > 0 && (
                 <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-white"></span>
               )}
             </button>
         </div>
      </div>
      
      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-3 pb-safe z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`flex flex-col items-center gap-1 ${
              currentView === item.id ? 'text-blue-600' : 'text-gray-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>

       {/* Notifications Panel (Mobile & Desktop specific positioning handled in component/parent) */}
       {showNotifications && (
         <div className="fixed md:absolute md:left-64 md:top-0 right-0 top-0 z-40">
            <NotificationsPanel 
              notifications={notifications} 
              onClose={() => setShowNotifications(false)} 
            />
         </div>
       )}
    </>
  );
};

export default Navbar;