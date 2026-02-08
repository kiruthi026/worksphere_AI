import {
    Search,
    Filter,
    Plus,
    MoreVertical,
    ChevronDown,
    MoreHorizontal
} from 'lucide-react';

const Team = () => {
    const teamMembers = [
        {
            id: 1,
            name: "Sarah Johnson",
            email: "sarah.johnson@company.com",
            role: "Admin",
            roleColor: "bg-purple-100 text-purple-700",
            status: "Active",
            statusColor: "bg-green-100 text-green-700",
            assignedTasks: 12,
            overdue: 2,
            completionRate: 94,
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        {
            id: 2,
            name: "Michael Chen",
            email: "michael.chen@company.com",
            role: "Manager",
            roleColor: "bg-blue-100 text-blue-700",
            status: "Active",
            statusColor: "bg-green-100 text-green-700",
            assignedTasks: 18,
            overdue: 1,
            completionRate: 89,
            avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        {
            id: 3,
            name: "Emma Davis",
            email: "emma.davis@company.com",
            role: "Contributor",
            roleColor: "bg-green-100 text-green-700",
            status: "Busy",
            statusColor: "bg-amber-100 text-amber-700",
            assignedTasks: 15,
            overdue: 3,
            completionRate: 82,
            avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        },
        {
            id: 4,
            name: "James Wilson",
            email: "james.wilson@company.com",
            role: "Contributor",
            roleColor: "bg-green-100 text-green-700",
            status: "Offline",
            statusColor: "bg-slate-100 text-slate-700",
            assignedTasks: 10,
            overdue: 0,
            completionRate: 90,
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        }
    ];

    const chartData = [95, 88, 82, 90, 86, 84, 92, 88];
    const chartLabels = ["Sarah J.", "Michael C.", "Emma D.", "James W.", "Lisa A.", "David H.", "Rachel T.", "Tom H."];

    return (
        <div className="flex flex-col h-full overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Team Management</h1>
                    <p className="text-slate-500 mt-1">Manage your team members and workload</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors bg-white">
                        <Filter size={18} />
                        <span>Integrations</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Plus size={20} />
                        <span>Add Member</span>
                    </button>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-wrap gap-4 items-center justify-between">
                <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search team members..."
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <select className="appearance-none bg-white border border-slate-200 text-slate-700 px-4 py-2 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                            <option>All Roles</option>
                            <option>Admin</option>
                            <option>Manager</option>
                            <option>Contributor</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                    </div>
                    <div className="relative">
                        <select className="appearance-none bg-white border border-slate-200 text-slate-700 px-4 py-2 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Busy</option>
                            <option>Offline</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                    </div>
                    <div className="relative">
                        <select className="appearance-none bg-white border border-slate-200 text-slate-700 px-4 py-2 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                            <option>Sort by Name</option>
                            <option>Sort by Performance</option>
                            <option>Sort by Tasks</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                {/* Left Column - Stats */}
                <div className="xl:col-span-1 space-y-6">
                    {/* Task Distribution */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 mb-6">Task Distribution</h3>
                        <div className="relative w-48 h-48 mx-auto">
                            {/* Simple CSS Conic Gradient Pie Chart */}
                            <div className="w-full h-full rounded-full" style={{
                                background: `conic-gradient(
                                    #8b5cf6 0% 35%, 
                                    #f59e0b 35% 50%, 
                                    #22c55e 50% 72%, 
                                    #3b82f6 72% 100%
                                )`
                            }}></div>
                            {/* Inner white circle for donut effect if needed, but image is pie */}

                            {/* Legend labels positioned on top - simplified for this demo */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                {/* Positioning labels roughly where they are in the image */}
                                <span className="absolute top-[25%] right-[25%] text-[10px] font-bold text-white">Admin<br />35%</span>
                                <span className="absolute top-[30%] left-[25%] text-[10px] font-bold text-white">Manager<br />28%</span>
                                <span className="absolute bottom-[25%] left-[25%] text-[10px] font-bold text-white">Contributor<br />22%</span>
                                <span className="absolute bottom-[20%] right-[30%] text-[10px] font-bold text-white">Viewer<br />15%</span>
                            </div>
                        </div>
                    </div>

                    {/* Team Stats */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 mb-4">Team Stats</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500 text-sm">Total Members</span>
                                <span className="text-xl font-bold text-slate-900">8</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500 text-sm">Active Now</span>
                                <span className="text-xl font-bold text-emerald-500">5</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500 text-sm">Avg Completion</span>
                                <span className="text-xl font-bold text-blue-600">87%</span>
                            </div>
                        </div>
                    </div>

                    {/* Activity Heatmap */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 mb-4">Activity Heatmap</h3>
                        <div className="flex gap-2">
                            <div className="flex flex-col gap-2 text-[10px] text-slate-400 mt-1">
                                <span>Week 4</span>
                                <span>Week 3</span>
                                <span>Week 2</span>
                                <span>Week 1</span>
                            </div>
                            <div className="flex-1 grid grid-cols-7 gap-1">
                                {[...Array(28)].map((_, i) => {
                                    // Generate random opacity for visual effect
                                    const opacity = Math.random() > 0.3 ? Math.max(0.2, Math.random()) : 0.1;
                                    return (
                                        <div
                                            key={i}
                                            className="h-4 rounded-sm bg-blue-500"
                                            style={{ opacity: opacity }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 mt-2 pl-10 pr-1">
                            <span>Mon</span>
                            <span>Tue</span>
                            <span>Wed</span>
                            <span>Thu</span>
                            <span>Fri</span>
                            <span>Sat</span>
                            <span>Sun</span>
                        </div>
                    </div>
                </div>

                {/* Right Column - Team List */}
                <div className="xl:col-span-3 space-y-4">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                                {/* User Info */}
                                <div className="flex items-start gap-4 flex-1 min-w-[200px]">
                                    <div className="relative">
                                        <img
                                            src={member.avatar}
                                            alt={member.name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${member.status === 'Active' ? 'bg-green-500' : member.status === 'Busy' ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-bold text-slate-900">{member.name}</h3>
                                        </div>
                                        <p className="text-sm text-slate-500 mb-2">{member.email}</p>
                                        <div className="flex gap-2">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${member.roleColor}`}>{member.role}</span>
                                            <span className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${member.statusColor}`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${member.status === 'Active' ? 'bg-green-500' : member.status === 'Busy' ? 'bg-amber-500' : 'bg-slate-400'}`}></div>
                                                {member.status}
                                            </span>
                                        </div>
                                    </div>
                                    <button className="ml-auto md:hidden text-slate-400">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </div>

                                {/* Stats Grid */}
                                <div className="flex-1 grid grid-cols-3 gap-8 w-full md:w-auto">
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Assigned Tasks</p>
                                        <p className="text-xl font-bold text-slate-900">{member.assignedTasks}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Overdue</p>
                                        <p className="text-xl font-bold text-red-500">{member.overdue}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Completion Rate</p>
                                        <p className="text-xl font-bold text-emerald-500">{member.completionRate}%</p>
                                    </div>
                                </div>

                                <button className="hidden md:block text-slate-400 hover:text-slate-600">
                                    <MoreVertical size={20} />
                                </button>
                            </div>

                            {/* Progress Bar */}
                            <div className="mt-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-semibold text-slate-500">Workload Progress</span>
                                    <span className="text-xs text-slate-400">{member.completionRate}/100</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 rounded-full"
                                        style={{ width: `${member.completionRate}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar Chart */}
            <div className="mt-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-6">Task Completion by Member</h3>
                <div className="h-48 flex items-end justify-between gap-4">
                    {chartData.map((height, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                            <div className="w-full bg-blue-50 rounded-t-sm relative h-full flex items-end">
                                <div
                                    className="w-full bg-blue-500 rounded-t-sm transition-all duration-500 ease-out group-hover:bg-blue-600"
                                    style={{ height: `${height}%` }}
                                >
                                    {/* Tooltip */}
                                    <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs py-1 px-2 rounded transition-opacity whitespace-nowrap z-10">
                                        {height} tasks
                                    </div>
                                </div>
                            </div>
                            <span className="text-xs text-slate-500 font-medium whitespace-nowrap">{chartLabels[index]}</span>
                        </div>
                    ))}
                </div>
                {/* Y-axis lines background could be added here for more detail, but keeping it clean as per image style */}
            </div>
        </div>
    );
};

export default Team;
