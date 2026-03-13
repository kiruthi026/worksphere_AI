import React, { useState, useEffect } from 'react';
import { MoreHorizontal, Calendar as CalendarIcon, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Task {
    id: number;
    title: string;
    description: string;
    priority: string;
    status: string;
    dueDate: string | null;
    tags: string[];
    assignee?: string;
    createdAt: string;
}

interface DashboardProps {
    onNavigate: (view: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/tasks');
                if (res.ok) {
                    const data = await res.json();
                    setTasks(data);
                }
            } catch (err) {
                console.error('Error fetching tasks:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchTasks();
    }, []);

    // 1. Calculate Stats
    const todoCount = tasks.filter(t => t.status === 'To Do').length;
    const inProgressCount = tasks.filter(t => t.status === 'In Progress').length;
    const doneCount = tasks.filter(t => t.status === 'Completed' || t.status === 'Review').length;

    const now = new Date();
    const fortyEightHoursFromNow = new Date(now.getTime() + 48 * 60 * 60 * 1000);
    const dueSoonCount = tasks.filter(t => {
        if (!t.dueDate || t.status === 'Completed') return false;
        const dueDate = new Date(t.dueDate);
        return dueDate > now && dueDate <= fortyEightHoursFromNow;
    }).length;

    // 2. Upcoming Deadlines (sorted by due date, incomplete only)
    const upcomingDeadlines = tasks
        .filter(t => t.dueDate && t.status !== 'Completed')
        .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
        .slice(0, 3);

    // 3. Recent Tasks (sorted by creation date)
    const recentTasks = [...tasks]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4);

    if (isLoading) {
        return <div className="flex items-center justify-center h-full"><p className="text-slate-500 font-medium">Loading dashboard data...</p></div>;
    }

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* 1. Overview Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    label="To Do"
                    value={todoCount.toString()}
                    icon={<div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center"><MoreHorizontal /></div>}
                    trend="Updated live"
                    trendColor="text-blue-500"
                />
                <StatsCard
                    label="In Progress"
                    value={inProgressCount.toString()}
                    icon={<div className="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center"><Clock /></div>}
                    trend="Current focus"
                    trendColor="text-yellow-500"
                />
                <StatsCard
                    label="Done"
                    value={doneCount.toString()}
                    icon={<div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center"><CheckCircle2 /></div>}
                    trend="Total progress"
                    trendColor="text-green-500"
                />
                <StatsCard
                    label="Due Soon"
                    value={dueSoonCount.toString()}
                    icon={<div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center"><AlertCircle /></div>}
                    subtext="Next 48 hours"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 2. Upcoming Deadlines */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-800 text-lg">Upcoming Deadlines</h3>
                        <button
                            onClick={() => onNavigate('tasks')}
                            className="text-sm text-blue-600 font-medium hover:text-blue-700"
                        >
                            View All
                        </button>
                    </div>
                    <div className="space-y-6">
                        {upcomingDeadlines.length > 0 ? (
                            upcomingDeadlines.map(task => {
                                const dueDate = new Date(task.dueDate!);
                                const diffTime = Math.abs(dueDate.getTime() - now.getTime());
                                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                                return (
                                    <DeadlineItem
                                        key={task.id}
                                        date={dueDate.getDate().toString()}
                                        month={dueDate.toLocaleString('default', { month: 'short' })}
                                        title={task.title}
                                        dueText={`Due in ${diffDays} day${diffDays !== 1 ? 's' : ''}`}
                                        tag={task.tags[0] || 'Task'}
                                        tagColor="text-purple-600 bg-purple-50"
                                        onClick={() => onNavigate('tasks')}
                                    />
                                );
                            })
                        ) : (
                            <p className="text-sm text-slate-400 italic">No upcoming deadlines</p>
                        )}
                    </div>
                </div>

                {/* 3. Calendar (Mockup remains) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-800 text-lg">Calendar</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span className="cursor-pointer hover:text-gray-900">&lt;</span>
                            <span className="font-medium text-gray-900">{now.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
                            <span className="cursor-pointer hover:text-gray-900">&gt;</span>
                        </div>
                    </div>
                    {/* Simple Grid Calendar - Still a visual mockup for now */}
                    <div className="grid grid-cols-7 text-center text-sm mb-2 text-gray-400 font-medium">
                        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                    </div>
                    <div className="grid grid-cols-7 text-center text-sm gap-y-3 font-medium text-gray-600">
                        {/* Placeholder days representing current month */}
                        {Array.from({ length: 31 }, (_, i) => i + 1).slice(0, 28).map(day => (
                            <span key={day} className={day === now.getDate() ? "bg-blue-600 text-white rounded-lg shadow-md shadow-blue-200" : ""}>
                                {day}
                            </span>
                        ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between text-sm">
                        <span className="text-gray-500">Synced with cloud</span>
                        <div className="flex gap-2">
                            <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-blue-600 text-[10px] font-bold">G</div>
                            <div className="w-5 h-5 rounded bg-blue-600 flex items-center justify-center text-white text-[10px] font-bold">O</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 5. Recent Tasks */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-800 text-lg">Recent Tasks</h3>
                        <button
                            onClick={() => onNavigate('tasks')}
                            className="text-sm text-blue-600 font-medium hover:text-blue-700"
                        >
                            View All Tasks
                        </button>
                    </div>
                    <div className="space-y-2">
                        {recentTasks.map(task => {
                            const date = new Date(task.createdAt);
                            return (
                                <TaskEntry
                                    key={task.id}
                                    title={task.title}
                                    tag={task.tags[0] || 'General'}
                                    tagColor="text-blue-600 bg-blue-50"
                                    date={`${date.toLocaleString('default', { month: 'short' })} ${date.getDate()}`}
                                    avatar={`https://ui-avatars.com/api/?name=${task.assignee || 'U'}&background=random`}
                                    checked={task.status === 'Completed'}
                                    onClick={() => onNavigate('tasks')}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* 6. Team Activity (Manual Mockup as no Backend API exists yet) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-800 text-lg">Team Activity</h3>
                        <button
                            onClick={() => onNavigate('team')}
                            className="text-sm text-blue-600 font-medium hover:text-blue-700"
                        >
                            View All
                        </button>
                    </div>
                    <div className="space-y-6">
                        <ActivityItem
                            avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            name="kiruthika"
                            action="updated the project dashboard"
                            time="Just now"
                        />
                        <ActivityItem
                            avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            name="Sarah Johnson"
                            action="started working on 'Mobile App'"
                            time="2 hours ago"
                        />
                        <ActivityItem
                            avatar="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            name="Michael Chen"
                            action="added a new task to the roadmap"
                            time="Yesterday"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Subcomponents ---

const StatsCard = ({ label, value, icon, trend, trendColor, subtext }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
            {icon}
        </div>
        <h4 className="text-gray-500 text-sm font-medium mb-1">{label}</h4>
        <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-gray-800 leading-none">{value}</span>
            {trend && <span className={`text-xs font-semibold mb-1 ${trendColor} bg-opacity-10 px-0 rounded`}>{trend}</span>}
        </div>
        {subtext && <p className="text-xs text-gray-400 mt-2">{subtext}</p>}
    </div>
);

const DeadlineItem = ({ date, month, title, dueText, tag, tagColor, onClick }: any) => (
    <div className="flex items-start gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition-colors" onClick={onClick}>
        <div className="flex flex-col items-center justify-center min-w-[3.5rem] h-[3.5rem] bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-lg font-bold text-gray-800 leading-none">{date}</span>
            <span className="text-xs text-gray-500 font-medium">{month}</span>
        </div>
        <div className="flex-1 min-w-0 pt-1">
            <h4 className="text-gray-900 font-semibold text-sm truncate">{title}</h4>
            <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-red-500 font-medium">{dueText}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${tagColor}`}>{tag}</span>
            </div>
        </div>
    </div>
);



const TaskEntry = ({ title, tag, tagColor, date, avatar, checked, onClick }: any) => (
    <div
        onClick={onClick}
        className="group flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 cursor-pointer"
    >
        <div className={`w-5 h-5 rounded border-2 mr-4 flex items-center justify-center cursor-pointer transition-colors ${checked ? 'bg-blue-500 border-blue-500' : 'border-gray-300'}`}>
            {checked && <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-white rotate-[-45deg] mb-0.5"></div>}
        </div>
        <div className="flex-1 min-w-0">
            <h5 className={`text-sm font-medium ${checked ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{title}</h5>
            <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${tagColor}`}>{tag}</span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                    <CalendarIcon size={10} /> {date}
                </span>
            </div>
        </div>
        <img src={avatar} className="w-6 h-6 rounded-full border border-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity" alt="Assignee" />
    </div>
);

const ActivityItem = ({ avatar, name, action, time }: any) => (
    <div className="flex gap-4">
        <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover" />
        <div className="pt-0.5">
            <p className="text-sm text-gray-800">
                <span className="font-semibold">{name}</span> <span className="text-gray-600">{action}</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">{time}</p>
        </div>
    </div>
);

export default Dashboard;
