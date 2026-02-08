import { useState } from 'react';
import {
    Plus,
    Filter,
    LayoutList,
    Kanban,
    Calendar as CalendarIcon,
    FileText,
    MessageSquare,
    Link2,
    GripVertical,
    ChevronLeft,
    ChevronRight,
    Search,
    ChevronDown
} from 'lucide-react';

interface MyTasksProps {
    onNavigate?: (view: string) => void;
    userProfile?: {
        name: string;
    } | null;
}

interface Activity {
    id: number;
    user: string;
    avatar: string;
    action: string;
    target?: string;
    targetColor?: string;
    context: string;
    time: string;
    content?: string;
    isFile?: boolean;
    fileName?: string;
}

const MyTasks: React.FC<MyTasksProps> = ({ onNavigate, userProfile }) => {
    const [activeTab, setActiveTab] = useState('kanban');

    const tasks = [
        {
            id: 1,
            title: "Website Redesign",
            description: "Update hero section with new branding guidelines and improved call-to-action buttons",
            priority: "High",
            status: "To Do",
            day: 1,
            dueDate: "Jan 30",
            assignee: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            comments: 3,
            subtasks: 2
        },
        {
            id: 2,
            title: "Client Meeting",
            description: "Review project milestones with the client",
            priority: "Medium",
            status: "To Do",
            day: 3,
            dueDate: "Feb 2",
            assignee: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            comments: 1,
            subtasks: 5
        },
        {
            id: 3,
            title: "Code Review",
            description: "Review the new authentication flow",
            priority: "Low",
            status: "To Do",
            day: 5,
            dueDate: "Jan 31",
            assignee: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            comments: 5,
            subtasks: 4
        },
        {
            id: 4,
            title: "Update Docs",
            description: "Add new API endpoints to documentation",
            priority: "Low",
            status: "To Do",
            day: 5,
            dueDate: "Jan 30",
            assignee: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            comments: 4,
            subtasks: 6
        },
        {
            id: 5,
            title: "Deploy to Production",
            description: "Final deployment of the v1.2.0 release",
            priority: "High",
            status: "To Do",
            day: 7,
            dueDate: "Jan 28",
            assignee: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            comments: 6,
            subtasks: 3
        },
        {
            id: 6,
            title: "Team Workshop",
            description: "Workshop on new design systems",
            priority: "Medium",
            status: "In Progress",
            day: 10,
            dueDate: "Feb 5",
            assignee: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 7,
            title: "Launch Campaign",
            description: "Go live with the marketing campaign",
            priority: "High",
            status: "In Progress",
            day: 12,
            dueDate: "Jan 29",
            assignee: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 8,
            title: "Review Analytics",
            description: "Analyze initial launch data",
            priority: "Medium",
            status: "In Progress",
            day: 12,
            dueDate: "Jan 30",
            assignee: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 9,
            title: "Budget Planning",
            description: "Finalize financial plan for Q1",
            priority: "Medium",
            status: "Review",
            day: 14,
            dueDate: "Jan 26",
            assignee: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 10,
            title: "Design Review",
            description: "Internal peer review of the new UI",
            priority: "Low",
            status: "Review",
            day: 18,
            dueDate: "Feb 1",
            assignee: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 11,
            title: "Sprint Planning",
            description: "Planning for the next two weeks",
            priority: "Medium",
            status: "Completed",
            day: 20,
            dueDate: "Feb 2",
            assignee: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 12,
            title: "Write Report",
            description: "Monthly status report writing",
            priority: "Low",
            status: "Completed",
            day: 20,
            dueDate: "Feb 4",
            assignee: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 13,
            title: "Deadline: Q4 Report",
            description: "Last day to submit Q4 results",
            priority: "High",
            status: "Completed",
            day: 25,
            dueDate: "Jan 29",
            assignee: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        },
        {
            id: 14,
            title: "Year-End Review",
            description: "Company-wide review session",
            priority: "Medium",
            status: "Completed",
            day: 31,
            dueDate: "Dec 31",
            assignee: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        }
    ];

    const columns = [
        { id: 'To Do', title: 'To Do', color: 'bg-gray-400', count: tasks.filter(t => t.status === 'To Do').length },
        { id: 'In Progress', title: 'In Progress', color: 'bg-blue-500', count: tasks.filter(t => t.status === 'In Progress').length },
        { id: 'Review', title: 'Review', color: 'bg-purple-500', count: tasks.filter(t => t.status === 'Review').length },
        { id: 'Completed', title: 'Completed', color: 'bg-green-500', count: tasks.filter(t => t.status === 'Completed').length },
    ];

    const activities: Activity[] = [
        {
            id: 1,
            user: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            action: "updated status to",
            target: "In Progress",
            targetColor: "text-blue-600 font-medium",
            context: "Redesign landing page hero section",
            time: "2 minutes ago"
        },
        {
            id: 2,
            user: "Mike Johnson",
            avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            action: "added a comment",
            content: "Fixed the OAuth flow, ready for testing",
            context: "Fix authentication bug in mobile app",
            time: "15 minutes ago"
        },
        {
            id: 3,
            user: "Emma Wilson",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            action: "uploaded a file",
            context: "Website Redesign",
            isFile: true,
            fileName: "brand_guidelines_v2.pdf",
            time: "1 hour ago"
        }
    ];

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'High': return 'bg-red-100 text-red-700';
            case 'Medium': return 'bg-amber-100 text-amber-700';
            case 'Low': return 'bg-emerald-100 text-emerald-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'In Progress': return 'bg-amber-100 text-amber-700';
            case 'Review': return 'bg-blue-100 text-blue-700';
            case 'To Do': return 'bg-slate-100 text-slate-700';
            case 'Completed': return 'bg-emerald-100 text-emerald-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const MoreHorizontalIcon = ({ size }: { size: number }) => (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
    );

    return (
        <div className="flex h-full gap-6">
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header Actions */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-6">
                        <h1 className="text-2xl font-bold text-slate-900">
                            {userProfile ? `${userProfile.name}'s Tasks` : 'Task Board'}
                        </h1>

                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            <button
                                onClick={() => setActiveTab('kanban')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'kanban' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                <Kanban size={16} />
                                <span>Kanban</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('list')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                <LayoutList size={16} />
                                <span>List</span>
                            </button>
                            <button
                                onClick={() => setActiveTab('calendar')}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'calendar' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                <CalendarIcon size={16} />
                                <span>Calendar</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden lg:flex items-center gap-4 text-xs font-bold text-slate-500">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                <span>High: {tasks.filter(t => t.priority === 'High').length}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                                <span>Medium: {tasks.filter(t => t.priority === 'Medium').length}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                <span>Low: {tasks.filter(t => t.priority === 'Low').length}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
                                <Filter size={18} />
                                <span>Filter</span>
                            </button>
                            <button
                                onClick={() => onNavigate && onNavigate('create-task')}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                                <Plus size={20} />
                                <span>New Task</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main View Area */}
                <div className="flex-1 min-h-0">
                    {activeTab === 'list' ? (
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-full">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        <th className="pl-6 pr-3 py-3 w-10">
                                            <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                        </th>
                                        <th className="px-3 py-3">Task Title</th>
                                        <th className="px-3 py-3">Priority</th>
                                        <th className="px-3 py-3">Status</th>
                                        <th className="px-3 py-3">Due Date</th>
                                        <th className="px-3 py-3">Assigned</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {tasks.map((task) => (
                                        <tr key={task.id} className="hover:bg-slate-50 transition-colors group">
                                            <td className="pl-6 pr-3 py-4">
                                                <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                            </td>
                                            <td className="px-3 py-4">
                                                <div className="font-medium text-slate-900">{task.title}</div>
                                                <div className="text-sm text-slate-500 mt-0.5">{task.description}</div>
                                            </td>
                                            <td className="px-3 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                                                    {task.priority}
                                                </span>
                                            </td>
                                            <td className="px-3 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                                                    {task.status}
                                                </span>
                                            </td>
                                            <td className="px-3 py-4">
                                                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                                                    <CalendarIcon size={14} />
                                                    <span>{task.dueDate}</span>
                                                </div>
                                            </td>
                                            <td className="px-3 py-4">
                                                <img
                                                    src={task.assignee}
                                                    alt="Assignee"
                                                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : activeTab === 'kanban' ? (
                        <div className="flex gap-6 overflow-x-auto pb-4 h-full min-h-0">
                            {columns.map(column => (
                                <div key={column.id} className="flex-shrink-0 w-[300px] flex flex-col min-h-0">
                                    <div className="flex items-center justify-between mb-4 px-2">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${column.color}`}></div>
                                            <h3 className="font-bold text-slate-800">{column.title}</h3>
                                            <span className="text-slate-400 text-sm font-medium ml-1">{column.count}</span>
                                        </div>
                                        <button className="text-slate-300 hover:text-slate-500">
                                            <MoreHorizontalIcon size={18} />
                                        </button>
                                    </div>

                                    <div className="flex-1 overflow-y-auto space-y-4 px-1 custom-scrollbar">
                                        {tasks.filter(t => t.status === column.id).map(task => (
                                            <div key={task.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group relative pr-2">
                                                <div className={`absolute left-0 top-6 bottom-6 w-1 rounded-r-lg ${task.priority === 'High' ? 'bg-red-500' :
                                                    task.priority === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'
                                                    }`}></div>

                                                <div className="flex justify-between items-start mb-2 pl-2">
                                                    <h4 className="font-bold text-slate-800 text-sm leading-tight flex-1">{task.title}</h4>
                                                    <button className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <GripVertical size={16} />
                                                    </button>
                                                </div>

                                                <p className="text-xs text-slate-500 line-clamp-2 mb-4 pl-2 leading-relaxed">
                                                    {task.description}
                                                </p>

                                                <div className="pl-2 mb-4">
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${task.priority === 'High' ? 'bg-red-50 text-red-600 border-red-100' :
                                                        task.priority === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                            'bg-emerald-50 text-emerald-600 border-emerald-100'
                                                        }`}>
                                                        {task.priority} Priority
                                                    </span>
                                                </div>

                                                <div className="flex items-center justify-between pl-2">
                                                    <div className="flex -space-x-1">
                                                        <img src={task.assignee} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" alt="" />
                                                    </div>

                                                    <div className="flex items-center gap-3 text-slate-400">
                                                        <div className="flex items-center gap-1">
                                                            <CalendarIcon size={12} />
                                                            <span className="text-[10px] font-medium">{task.dueDate}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <MessageSquare size={12} />
                                                            <span className="text-[10px] font-medium">{task.comments || 0}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <Link2 size={12} />
                                                            <span className="text-[10px] font-medium">{task.subtasks || 0}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden min-h-0">
                            {/* Calendar Filters */}
                            <div className="flex items-center justify-between p-4 border-b border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className="relative">
                                        <select className="appearance-none bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
                                            <option>All Priorities</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                    </div>
                                    <div className="relative">
                                        <select className="appearance-none bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
                                            <option>All Status</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                    </div>
                                    <div className="relative">
                                        <select className="appearance-none bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 pr-8 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer">
                                            <option>All Assignees</option>
                                        </select>
                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                                    </div>
                                    <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-600 ml-2">
                                        <input type="checkbox" className="rounded border-slate-300 text-blue-600" />
                                        <span>Hide Completed</span>
                                    </label>
                                </div>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                    <input
                                        type="text"
                                        placeholder="Search tasks..."
                                        className="pl-9 pr-4 py-1.5 border border-slate-200 bg-slate-50 text-sm rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    />
                                </div>
                            </div>

                            {/* Calendar Header */}
                            <div className="flex items-center justify-between px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <h2 className="text-xl font-bold text-slate-900">December 2024</h2>
                                    <div className="flex items-center gap-1">
                                        <button className="p-1 hover:bg-slate-100 rounded text-slate-500"><ChevronLeft size={20} /></button>
                                        <button className="p-1 hover:bg-slate-100 rounded text-slate-500"><ChevronRight size={20} /></button>
                                    </div>
                                    <button className="px-3 py-1 text-sm font-medium text-blue-600 border border-blue-100 rounded-lg hover:bg-blue-50">Today</button>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                                        <span>High Priority</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                                        <span>Medium Priority</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                                        <span>Low Priority</span>
                                    </div>
                                </div>
                            </div>

                            {/* Calendar Grid */}
                            <div className="flex-1 overflow-y-auto min-h-0">
                                <div className="grid grid-cols-7 border-t border-slate-100 min-w-[800px]">
                                    {['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'].map(day => (
                                        <div key={day} className="py-2 text-center text-[10px] font-bold text-slate-400 border-b border-r border-slate-100 bg-slate-50/50">
                                            {day}
                                        </div>
                                    ))}
                                    {/* Empty days for Nov */}
                                    {[26, 27, 28, 29, 30].map(d => (
                                        <div key={`prev-${d}`} className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/30">
                                            <span className="text-xs text-slate-300 font-medium">{d}</span>
                                        </div>
                                    ))}
                                    {/* Dec Days */}
                                    {Array.from({ length: 31 }, (_, i) => i + 1).map(day => {
                                        const isToday = day === 12;
                                        const dayTasks = tasks.filter(t => t.day === day);
                                        return (
                                            <div key={day} className={`min-h-[120px] p-2 border-b border-r border-slate-100 transition-colors ${isToday ? 'bg-blue-50/20 ring-1 ring-blue-500 ring-inset' : 'hover:bg-slate-50/30'}`}>
                                                <div className="flex justify-between items-start mb-2">
                                                    <span className={`text-xs font-bold ${isToday ? 'text-blue-600' : 'text-slate-400'}`}>{day}</span>
                                                    {isToday && <span className="text-[8px] font-bold px-1.5 py-0.5 bg-blue-500 text-white rounded">TODAY</span>}
                                                </div>
                                                <div className="space-y-1">
                                                    {dayTasks.map(task => (
                                                        <div key={task.id} className={`p-1.5 rounded-lg border flex items-center justify-between gap-1 shadow-sm ${task.priority === 'High' ? 'bg-red-50 border-red-100 text-red-700' :
                                                            task.priority === 'Medium' ? 'bg-amber-50 border-amber-100 text-amber-700' :
                                                                'bg-emerald-50 border-emerald-100 text-emerald-700'
                                                            }`}>
                                                            <div className="flex items-center gap-1.5 min-w-0">
                                                                <img src={task.assignee} className="w-4 h-4 rounded-full border border-white" alt="" />
                                                                <span className="text-[10px] font-bold truncate leading-none">{task.title}</span>
                                                            </div>
                                                            <div className={`flex-shrink-0 w-4 h-4 rounded flex items-center justify-center text-[9px] font-black text-white ${task.priority === 'High' ? 'bg-red-500' :
                                                                task.priority === 'Medium' ? 'bg-amber-500' :
                                                                    'bg-emerald-500'
                                                                }`}>
                                                                {task.priority[0]}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                    {/* Next month days */}
                                    {[1, 2, 3, 4, 5, 6].map(d => (
                                        <div key={`next-${d}`} className="min-h-[120px] p-2 border-b border-r border-slate-100 bg-slate-50/30">
                                            <span className="text-xs text-slate-300 font-medium">{d}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Activity Sidebar */}
            <div className="w-80 border-l border-slate-200 pl-6 flex-shrink-0 hidden xl:block">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h2>
                <div className="space-y-6">
                    {activities.map((activity) => (
                        <div key={activity.id} className="relative pl-4">
                            {/* Timeline Line */}
                            <div className="absolute left-0 top-2 bottom-[-24px] w-px bg-slate-200 last:bottom-0"></div>

                            <div className="flex gap-3">
                                <img
                                    src={activity.avatar}
                                    alt={activity.user}
                                    className="w-8 h-8 rounded-full flex-shrink-0 z-10 relative bg-white"
                                />
                                <div className="text-sm">
                                    <p className="text-slate-900">
                                        <span className="font-semibold">{activity.user}</span> {activity.action}
                                        {activity.target && <span className={` ml-1 ${activity.targetColor}`}>{activity.target}</span>}
                                    </p>
                                    <p className="text-slate-500 mt-0.5">{activity.context}</p>

                                    {activity.content && (
                                        <div className="mt-2 bg-slate-50 p-2 rounded border border-slate-200 text-slate-600 text-xs">
                                            "{activity.content}"
                                        </div>
                                    )}

                                    {activity.isFile && (
                                        <div className="mt-2 flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-200 text-slate-600">
                                            <FileText size={16} className="text-red-500" />
                                            <span className="text-xs font-medium">{activity.fileName}</span>
                                        </div>
                                    )}

                                    <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyTasks;
