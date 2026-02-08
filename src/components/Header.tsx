import React from 'react';
import { Search, Bell, Menu, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import NotificationPanel from './NotificationPanel';

interface HeaderProps {
    toggleSidebar: () => void;
    currentView?: string;
    onNavigate?: (view: string) => void;
    onLogout?: () => void;
    userProfile?: {
        name: string;
        title: string;
        photo?: string;
    } | null;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, userProfile, currentView = 'dashboard', onNavigate, onLogout }) => {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

    const getTitle = (view: string) => {
        switch (view) {
            case 'dashboard': return 'Dashboard';
            case 'tasks': return 'My Tasks';
            case 'team': return 'Team';
            case 'create-task': return 'Create Task';
            case 'profile': return 'Profile';
            default: return 'Dashboard';
        }
    };

    return (
        <header className="bg-slate-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10 text-white">
            <div className="flex items-center gap-4">
                {/* Toggle Button - Visible always since sidebar is hidden by default */}
                <button
                    onClick={toggleSidebar}
                    className="p-2 hover:bg-slate-800 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                    <Menu size={24} />
                </button>
                <h1 className="text-2xl font-bold text-white hidden sm:block">{getTitle(currentView)}</h1>
            </div>

            <div className="flex items-center gap-6">
                <div className="relative hidden md:block w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-800 text-white placeholder-slate-500 focus:bg-slate-800"
                    />
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        className="relative p-2 text-gray-400 hover:text-white transition-colors"
                    >
                        <Bell size={20} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <NotificationPanel isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} />

                    <div className="flex items-center gap-4 border-l border-slate-700 pl-4">
                        {userProfile ? (
                            <button
                                onClick={() => onNavigate?.('profile')}
                                className="flex items-center gap-3 hover:bg-slate-800 p-1 rounded-lg transition-colors group text-left"
                            >
                                <div className="text-right hidden sm:block">
                                    <p className="text-sm font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">{userProfile.name || 'User'}</p>
                                    <p className="text-[10px] text-slate-400 leading-tight uppercase tracking-wider">{userProfile.title || 'Member'}</p>
                                </div>
                                <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg overflow-hidden border border-slate-700 group-hover:border-blue-500 transition-all">
                                    {userProfile.photo && !userProfile.photo.includes('unsplash') ? (
                                        <img src={userProfile.photo} alt={userProfile.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={20} className="text-white" />
                                    )}
                                </div>
                            </button>
                        ) : (
                            <div className="flex items-center gap-3 animate-pulse">
                                <div className="text-right hidden sm:block space-y-1">
                                    <div className="h-3 w-20 bg-slate-700 rounded"></div>
                                    <div className="h-2 w-16 bg-slate-700 rounded"></div>
                                </div>
                                <div className="w-9 h-9 rounded-full bg-slate-700"></div>
                            </div>
                        )}

                        <button
                            onClick={() => {
                                if (window.confirm('Are you sure you want to logout?')) {
                                    onLogout?.();
                                }
                            }}
                            className="p-2 text-gray-400 hover:text-red-500 transition-all rounded-lg hover:bg-red-500/10 flex items-center justify-center"
                            title="Logout"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
