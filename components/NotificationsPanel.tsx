import React from 'react';
import { ICONS } from '../constants';
import { Notification } from '../types';

interface NotificationsPanelProps {
  notifications: Notification[];
  onClose: () => void;
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ notifications, onClose }) => {
  return (
    <div className="absolute right-0 top-16 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in mx-4 md:mx-0">
      <div className="p-4 border-b flex justify-between items-center bg-gray-50">
        <h3 className="font-bold text-gray-900">Notifications</h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <ICONS.X size={18} />
        </button>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <ICONS.Bell className="mx-auto mb-2 opacity-30" size={32} />
            <p className="text-sm">Aucune nouvelle notification</p>
          </div>
        ) : (
          notifications.map(notif => (
            <div key={notif.id} className={`p-4 border-b last:border-0 hover:bg-gray-50 transition-colors ${!notif.read ? 'bg-blue-50/50' : ''}`}>
              <div className="flex gap-3">
                <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${!notif.read ? 'bg-blue-600' : 'bg-transparent'}`} />
                <div>
                  <p className="text-sm text-gray-800">{notif.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{notif.timestamp}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPanel;