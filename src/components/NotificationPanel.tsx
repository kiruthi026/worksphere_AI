import React from 'react';
import { X } from 'lucide-react';

interface NotificationPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute right-0 top-16 w-80 md:w-96 bg-white rounded-xl shadow-xl border border-gray-200 z-50 mr-4 md:mr-6 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
                <h3 className="font-bold text-gray-800">Notifications</h3>
                <div className="flex items-center gap-3">
                    <button className="text-xs text-blue-600 font-medium hover:text-blue-700">Mark all read</button>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={16} />
                    </button>
                </div>
            </div>
            <div className="max-h-[70vh] overflow-y-auto">
                <div className="p-2 space-y-1">
                    <NotificationItem
                        icon="💬"
                        color="bg-blue-50 border-l-4 border-blue-500"
                        title="New comment on 'Website Redesign'"
                        time="Sarah left a comment 5 minutes ago"
                        unread
                    />
                    <NotificationItem
                        icon="✅"
                        color="bg-green-50 border-l-4 border-green-500"
                        title="Task completed"
                        time="Mike completed 'API Integration' 1 hour ago"
                        unread
                    />
                    <NotificationItem
                        icon="⚠️"
                        color="bg-yellow-50 border-l-4 border-yellow-400"
                        title="Deadline approaching"
                        time="'Mobile App' due in 2 days"
                    />
                    <NotificationItem
                        icon="📅"
                        color="bg-purple-50 border-l-4 border-purple-500"
                        title="Meeting reminder"
                        time="Sprint planning in 30 minutes"
                    />
                </div>
            </div>
            <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
                <button className="text-sm text-gray-500 hover:text-gray-700 font-medium">View all notifications</button>
            </div>
        </div>
    );
};

const NotificationItem = ({ icon, color, title, time, unread }: any) => (
    <div className={`p-3 rounded-lg flex items-start gap-3 hover:bg-gray-50 transition-colors cursor-pointer ${unread ? 'bg-blue-50/30' : ''}`}>
        <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-sm ${color} bg-opacity-40`}>
            {icon}
        </div>
        <div className="flex-1 min-w-0">
            <h5 className={`text-sm ${unread ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>{title}</h5>
            <p className="text-xs text-gray-500 mt-0.5">{time}</p>
        </div>
        {unread && <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></div>}
    </div>
);

export default NotificationPanel;
