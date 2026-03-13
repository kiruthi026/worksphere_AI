import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    CheckSquare,
    Users,
    Plus,
    X,
    User
} from 'lucide-react';

interface Project {
    id: number;
    name: string;
    color: string;
}

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    currentView?: string;
    onNavigate?: (view: string) => void;
    userProfile?: {
        name: string;
        email: string;
        photo?: string;
    } | null;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, currentView = 'dashboard', onNavigate, userProfile }) => {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/projects');
                if (res.ok) {
                    const data = await res.json();
                    setProjects(data);
                }
            } catch (err) {
                console.error('Failed to fetch projects:', err);
            }
        };

        fetchProjects();
    }, []);

    return (
        <div
            className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}
            style={{
                transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                position: 'fixed',
            }}
        >
            <div className="h-full flex flex-col p-4 relative">
                {/* Close Button specific for this mode */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white"
                >
                    <X size={20} />
                </button>

                {/* Logo */}
                <div className="flex items-center gap-2 mb-8 px-2 mt-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                        <CheckSquare size={20} className="text-white" />
                    </div>
                    <span className="text-xl font-bold font-sans">WorkSphere</span>
                </div>

                {/* New Task Button */}
                <button
                    onClick={() => onNavigate?.('create-task')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg mb-8 flex items-center justify-center gap-2 transition-colors font-medium">
                    <Plus size={20} />
                    <span>New Task</span>
                </button>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto">
                    <NavItem
                        icon={<LayoutDashboard size={20} />}
                        label="Dashboard"
                        active={currentView === 'dashboard'}
                        onClick={() => onNavigate?.('dashboard')}
                    />
                    <NavItem
                        icon={<CheckSquare size={20} />}
                        label="My Tasks"
                        badge="12"
                        active={currentView === 'tasks'}
                        onClick={() => onNavigate?.('tasks')}
                    />
                    <NavItem
                        icon={<Users size={20} />}
                        label="Team"
                        active={currentView === 'team'}
                        onClick={() => onNavigate?.('team')}
                    />

                    <div className="pt-8 pb-4">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-4">Projects</p>
                        <div className="space-y-1">
                            {projects.length > 0 ? (
                                projects.map(project => (
                                    <ProjectItem key={project.id} color={project.color} label={project.name} />
                                ))
                            ) : (
                                <p className="text-xs text-slate-600 px-4">No projects yet</p>
                            )}
                        </div>
                    </div>
                </nav>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-slate-800 space-y-4">
                    <button
                        onClick={() => onNavigate?.('profile')}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors hover:bg-slate-800 text-left ${currentView === 'profile' ? 'bg-slate-800 border-l-4 border-blue-500' : ''}`}
                    >
                        <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden flex-shrink-0 flex items-center justify-center">
                            {userProfile?.photo && !userProfile.photo.includes('unsplash') ? (
                                <img src={userProfile.photo} alt="User" className="w-full h-full object-cover" />
                            ) : (
                                <User size={24} className="text-slate-400" />
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${currentView === 'profile' ? 'text-blue-400' : 'text-white'}`}>{userProfile?.name || 'Loading...'}</p>
                            <p className="text-xs text-slate-500 truncate">{userProfile?.email || 'please wait'}</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    badge?: string;
    onClick?: () => void;
}

const NavItem = ({ icon, label, active = false, badge, onClick }: NavItemProps) => (
    <button
        onClick={onClick}
        className={`
    w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative text-left
    ${active
                ? 'bg-gradient-to-r from-blue-600/20 to-transparent border-l-4 border-blue-500 text-blue-400'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'}
  `}>
        <span className={`${active ? 'text-blue-500' : 'text-slate-400 group-hover:text-white'}`}>
            {icon}
        </span>
        <span className="font-medium">{label}</span>
        {badge && (
            <span className="ml-auto bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {badge}
            </span>
        )}
    </button>
);

const ProjectItem = ({ color, label }: { color: string, label: string }) => (
    <a href="#" className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
        <span className={`w-2 h-2 rounded-full ${color}`} />
        <span>{label}</span>
    </a>
);

export default Sidebar;
