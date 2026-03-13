import React, { useState, useEffect, useCallback } from 'react';
import {
    Plus,
    Filter,
    LayoutList,
    Kanban,
    Calendar as CalendarIcon,
    FileText,
    MessageSquare,
    GripVertical,
    ChevronLeft,
    ChevronRight,
    Search,
    ChevronDown,
    Trash2,
    RefreshCw,
    AlertCircle,
    Tag,
    User,
    X,
    CheckCircle2,
    Clock,
    Circle
} from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────────────────

interface Task {
    id: number;
    title: string;
    description: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'To Do' | 'In Progress' | 'Review' | 'Completed';
    dueDate: string | null;
    assignee: string;
    tags: string[];
    subtasks: { id: string; title: string; completed: boolean }[];
    comments: { id: string; text: string; author: string }[];
    links: string[];
    recurrence: string;
    visibility: string;
    createdBy: string;
    createdAt: string;
    // computed
    day?: number;
    dueDateFormatted?: string;
}

interface MyTasksProps {
    onNavigate?: (view: string) => void;
    userProfile?: { name: string } | null;
}

// ─── Helper: Assignee Avatar ─────────────────────────────────────────────────
const AssigneeAvatar: React.FC<{ name: string; size?: number }> = ({ name, size = 28 }) => {
    const initials = name
        ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';
    const colors = [
        'bg-blue-500', 'bg-purple-500', 'bg-green-500',
        'bg-amber-500', 'bg-pink-500', 'bg-indigo-500',
    ];
    const color = colors[name.charCodeAt(0) % colors.length];
    return (
        <div
            style={{ width: size, height: size, fontSize: size * 0.38 }}
            className={`${color} rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-sm flex-shrink-0`}
            title={name}
        >
            {initials}
        </div>
    );
};

// ─── Helper: Priority badge ──────────────────────────────────────────────────
const PriorityBadge: React.FC<{ priority: string }> = ({ priority }) => {
    const map: Record<string, string> = {
        High: 'bg-red-50 text-red-600 border-red-100',
        Medium: 'bg-amber-50 text-amber-600 border-amber-100',
        Low: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    };
    return (
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${map[priority] || 'bg-slate-50 text-slate-500 border-slate-100'}`}>
            {priority}
        </span>
    );
};

// ─── Helper: Status badge ────────────────────────────────────────────────────
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const map: Record<string, string> = {
        'To Do': 'bg-slate-100 text-slate-600',
        'In Progress': 'bg-blue-100 text-blue-700',
        'Review': 'bg-purple-100 text-purple-700',
        'Completed': 'bg-emerald-100 text-emerald-700',
    };
    return (
        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${map[status] || 'bg-slate-100 text-slate-600'}`}>
            {status}
        </span>
    );
};

// ─── Main Component ──────────────────────────────────────────────────────────
const MyTasks: React.FC<MyTasksProps> = ({ onNavigate, userProfile }) => {
    const [activeTab, setActiveTab] = useState<'kanban' | 'list' | 'calendar'>('kanban');
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterPriority, setFilterPriority] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [calendarMonth, setCalendarMonth] = useState(new Date());

    // ── Fetch all tasks ──────────────────────────────────────────────────────
    const fetchTasks = useCallback(async () => {
        setIsLoading(true);
        setError('');
        try {
            const res = await fetch('http://localhost:5000/api/tasks');
            if (!res.ok) throw new Error('Server error');
            const data: Task[] = await res.json();
            const formatted = data.map(task => ({
                ...task,
                tags: task.tags || [],
                subtasks: task.subtasks || [],
                comments: task.comments || [],
                links: task.links || [],
                day: task.dueDate ? new Date(task.dueDate).getDate() : null,
                dueDateFormatted: task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                    : 'No date',
            }));
            setTasks(formatted);
        } catch {
            setError('Unable to connect to server. Make sure the backend is running.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchTasks(); }, [fetchTasks]);

    // ── Delete a task ────────────────────────────────────────────────────────
    const handleDelete = async (id: number) => {
        if (!window.confirm('Delete this task?')) return;
        setDeletingId(id);
        try {
            const res = await fetch(`http://localhost:5000/api/tasks/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setTasks(prev => prev.filter(t => t.id !== id));
            } else {
                alert('Failed to delete task.');
            }
        } catch {
            alert('Server error. Could not delete task.');
        } finally {
            setDeletingId(null);
        }
    };

    // ── Update task status ───────────────────────────────────────────────────
    const handleStatusChange = async (id: number, newStatus: string) => {
        setUpdatingId(id);
        try {
            const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                setTasks(prev => prev.map(t => t.id === id ? { ...t, status: newStatus as Task['status'] } : t));
            }
        } catch {
            alert('Failed to update status.');
        } finally {
            setUpdatingId(null);
        }
    };

    // ── Filtered + searched tasks ────────────────────────────────────────────
    const filteredTasks = tasks.filter(t => {
        const matchSearch = !searchQuery ||
            t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (t.description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
            (t.assignee || '').toLowerCase().includes(searchQuery.toLowerCase());
        const matchPriority = !filterPriority || t.priority === filterPriority;
        const matchStatus = !filterStatus || t.status === filterStatus;
        return matchSearch && matchPriority && matchStatus;
    });

    const columns = [
        { id: 'To Do', title: 'To Do', color: 'bg-gray-400', dotColor: 'bg-gray-400', headerBg: 'bg-gray-50', count: filteredTasks.filter(t => t.status === 'To Do').length },
        { id: 'In Progress', title: 'In Progress', color: 'bg-blue-500', dotColor: 'bg-blue-500', headerBg: 'bg-blue-50', count: filteredTasks.filter(t => t.status === 'In Progress').length },
        { id: 'Review', title: 'Review', color: 'bg-purple-500', dotColor: 'bg-purple-500', headerBg: 'bg-purple-50', count: filteredTasks.filter(t => t.status === 'Review').length },
        { id: 'Completed', title: 'Completed', color: 'bg-green-500', dotColor: 'bg-green-500', headerBg: 'bg-green-50', count: filteredTasks.filter(t => t.status === 'Completed').length },
    ];

    // ── Calendar helpers ─────────────────────────────────────────────────────
    const calYear = calendarMonth.getFullYear();
    const calMon = calendarMonth.getMonth();
    const firstDayOfMonth = new Date(calYear, calMon, 1).getDay();
    const daysInMonth = new Date(calYear, calMon + 1, 0).getDate();
    const prevMonthDays = new Date(calYear, calMon, 0).getDate();
    const today = new Date();

    const monthLabel = calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const getTasksForDay = (day: number) =>
        filteredTasks.filter(t => {
            if (!t.dueDate) return false;
            const d = new Date(t.dueDate);
            return d.getFullYear() === calYear && d.getMonth() === calMon && d.getDate() === day;
        });

    // ── Priority color bar for kanban ────────────────────────────────────────
    const priorityBar: Record<string, string> = {
        High: 'bg-red-500', Medium: 'bg-amber-500', Low: 'bg-emerald-500'
    };

    const activeFiltersCount = [filterPriority, filterStatus, searchQuery].filter(Boolean).length;

    // ══════════════════ RENDER ═══════════════════════════════════════════════
    return (
        <div className="flex h-full gap-6">
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* ── Header ── */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4 flex-wrap">
                        <h1 className="text-2xl font-bold text-slate-900">
                            {userProfile ? `${userProfile.name}'s Tasks` : 'Task Board'}
                        </h1>

                        {/* View Tabs */}
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            {[
                                { id: 'kanban', icon: Kanban, label: 'Kanban' },
                                { id: 'list', icon: LayoutList, label: 'List' },
                                { id: 'calendar', icon: CalendarIcon, label: 'Calendar' },
                            ].map(({ id, icon: Icon, label }) => (
                                <button
                                    key={id}
                                    onClick={() => setActiveTab(id as any)}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <Icon size={16} /><span>{label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                        {/* Priority count pills */}
                        <div className="hidden lg:flex items-center gap-3 text-xs font-bold text-slate-500">
                            {[
                                { label: 'High', color: 'bg-red-500' },
                                { label: 'Medium', color: 'bg-amber-500' },
                                { label: 'Low', color: 'bg-emerald-500' },
                            ].map(({ label, color }) => (
                                <div key={label} className="flex items-center gap-1.5">
                                    <span className={`w-2 h-2 rounded-full ${color}`}></span>
                                    <span>{label}: {tasks.filter(t => t.priority === label).length}</span>
                                </div>
                            ))}
                        </div>

                        {/* Refresh */}
                        <button
                            onClick={fetchTasks}
                            disabled={isLoading}
                            className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-300 transition-colors"
                            title="Refresh tasks"
                        >
                            <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                        </button>

                        {/* Filter toggle */}
                        <button
                            onClick={() => setShowFilters(f => !f)}
                            className={`flex items-center gap-2 px-3 py-2 border rounded-lg text-sm font-medium transition-colors ${showFilters || activeFiltersCount > 0 ? 'bg-blue-50 border-blue-300 text-blue-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                        >
                            <Filter size={16} />
                            <span>Filter</span>
                            {activeFiltersCount > 0 && (
                                <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center">{activeFiltersCount}</span>
                            )}
                        </button>

                        {/* New Task */}
                        <button
                            onClick={() => onNavigate?.('create-task')}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm font-medium"
                        >
                            <Plus size={16} /><span>New Task</span>
                        </button>
                    </div>
                </div>

                {/* ── Search + Filter bar ── */}
                {showFilters && (
                    <div className="flex flex-wrap gap-3 mb-5 p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                        {/* Search */}
                        <div className="relative flex-1 min-w-[220px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Search tasks, assignees..."
                                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                            />
                            {searchQuery && (
                                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                    <X size={14} />
                                </button>
                            )}
                        </div>

                        {/* Priority filter */}
                        <div className="relative">
                            <select
                                value={filterPriority}
                                onChange={e => setFilterPriority(e.target.value)}
                                className="appearance-none pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-white"
                            >
                                <option value="">All Priorities</option>
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                        </div>

                        {/* Status filter */}
                        <div className="relative">
                            <select
                                value={filterStatus}
                                onChange={e => setFilterStatus(e.target.value)}
                                className="appearance-none pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-white"
                            >
                                <option value="">All Statuses</option>
                                <option value="To Do">To Do</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Review">Review</option>
                                <option value="Completed">Completed</option>
                            </select>
                            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                        </div>

                        {/* Clear filters */}
                        {activeFiltersCount > 0 && (
                            <button
                                onClick={() => { setSearchQuery(''); setFilterPriority(''); setFilterStatus(''); }}
                                className="flex items-center gap-1 px-3 py-2 text-sm text-red-500 hover:text-red-600 border border-red-100 rounded-lg hover:bg-red-50 transition-colors"
                            >
                                <X size={14} /> Clear
                            </button>
                        )}
                    </div>
                )}

                {/* ── Error ── */}
                {error && (
                    <div className="flex items-center gap-3 p-4 mb-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                        <AlertCircle size={18} className="flex-shrink-0" />
                        <span>{error}</span>
                        <button onClick={fetchTasks} className="ml-auto text-red-600 font-semibold hover:underline">Retry</button>
                    </div>
                )}

                {/* ── Loading Skeleton ── */}
                {isLoading && (
                    <div className="flex gap-5 h-full">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="flex-shrink-0 w-[280px] space-y-3">
                                <div className="h-6 w-3/4 bg-slate-200 rounded animate-pulse" />
                                {[1, 2].map(j => (
                                    <div key={j} className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
                                        <div className="h-4 bg-slate-200 rounded animate-pulse" />
                                        <div className="h-3 w-2/3 bg-slate-100 rounded animate-pulse" />
                                        <div className="h-3 w-1/2 bg-slate-100 rounded animate-pulse" />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {/* ══ KANBAN VIEW ══════════════════════════════════════════════════════════ */}
                {!isLoading && activeTab === 'kanban' && (
                    <div className="flex gap-5 overflow-x-auto pb-4 h-full min-h-0">
                        {columns.map(column => (
                            <div key={column.id} className="flex-shrink-0 w-[300px] flex flex-col min-h-0">
                                {/* Column Header */}
                                <div className={`flex items-center justify-between mb-3 px-3 py-2 rounded-lg ${column.headerBg}`}>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2.5 h-2.5 rounded-full ${column.dotColor}`} />
                                        <h3 className="font-bold text-slate-800 text-sm">{column.title}</h3>
                                        <span className="text-slate-400 text-xs font-semibold ml-1 bg-white px-1.5 py-0.5 rounded-full border border-slate-200">
                                            {column.count}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => onNavigate?.('create-task')}
                                        className="text-slate-400 hover:text-blue-600 transition-colors"
                                        title="Add task"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>

                                {/* Task Cards */}
                                <div className="flex-1 overflow-y-auto space-y-3 px-0.5 pb-2">
                                    {filteredTasks.filter(t => t.status === column.id).length === 0 && (
                                        <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-xl">
                                            No tasks here
                                        </div>
                                    )}
                                    {filteredTasks.filter(t => t.status === column.id).map(task => (
                                        <div
                                            key={task.id}
                                            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group relative"
                                        >
                                            {/* Priority bar */}
                                            <div className={`absolute left-0 top-5 bottom-5 w-1 rounded-r-full ${priorityBar[task.priority] || 'bg-slate-300'}`} />

                                            <div className="pl-3">
                                                {/* Title + actions */}
                                                <div className="flex justify-between items-start gap-2 mb-2">
                                                    <h4 className="font-bold text-slate-800 text-sm leading-tight flex-1">{task.title}</h4>
                                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                                                        {/* Status quick-change */}
                                                        <select
                                                            value={task.status}
                                                            onChange={e => handleStatusChange(task.id, e.target.value)}
                                                            disabled={updatingId === task.id}
                                                            className="text-[10px] border border-slate-200 rounded px-1 py-0.5 bg-white text-slate-600 focus:outline-none"
                                                            title="Change status"
                                                        >
                                                            <option>To Do</option>
                                                            <option>In Progress</option>
                                                            <option>Review</option>
                                                            <option>Completed</option>
                                                        </select>
                                                        <button
                                                            onClick={() => handleDelete(task.id)}
                                                            disabled={deletingId === task.id}
                                                            className="text-slate-300 hover:text-red-500 transition-colors p-0.5"
                                                            title="Delete task"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* Description */}
                                                {task.description && (
                                                    <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">{task.description}</p>
                                                )}

                                                {/* Tags */}
                                                {task.tags?.length > 0 && (
                                                    <div className="flex flex-wrap gap-1 mb-3">
                                                        {task.tags.slice(0, 3).map(tag => (
                                                            <span key={tag} className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-medium">
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Priority badge */}
                                                <div className="mb-3">
                                                    <PriorityBadge priority={task.priority} />
                                                </div>

                                                {/* Footer: assignee + due date + counts */}
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1.5">
                                                        {task.assignee ? (
                                                            <AssigneeAvatar name={task.assignee} size={24} />
                                                        ) : (
                                                            <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center">
                                                                <User size={12} className="text-slate-400" />
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-3 text-slate-400">
                                                        <div className="flex items-center gap-1">
                                                            <CalendarIcon size={11} />
                                                            <span className="text-[10px] font-medium">{task.dueDateFormatted}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <MessageSquare size={11} />
                                                            <span className="text-[10px] font-medium">{Array.isArray(task.comments) ? task.comments.length : 0}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <FileText size={11} />
                                                            <span className="text-[10px] font-medium">{Array.isArray(task.subtasks) ? task.subtasks.length : 0}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ══ LIST VIEW ════════════════════════════════════════════════════════════ */}
                {!isLoading && activeTab === 'list' && (
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex-1 min-h-0 overflow-y-auto">
                        {filteredTasks.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                                <Circle size={48} className="mb-3 opacity-30" />
                                <p className="font-medium">No tasks found</p>
                                <p className="text-sm mt-1">Create a new task to get started</p>
                                <button
                                    onClick={() => onNavigate?.('create-task')}
                                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2"
                                >
                                    <Plus size={16} /> New Task
                                </button>
                            </div>
                        ) : (
                            <table className="w-full text-left">
                                <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
                                    <tr className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                        <th className="pl-6 pr-3 py-3 w-10">
                                            <GripVertical size={14} className="text-slate-300" />
                                        </th>
                                        <th className="px-3 py-3">Task</th>
                                        <th className="px-3 py-3">Priority</th>
                                        <th className="px-3 py-3">Status</th>
                                        <th className="px-3 py-3">Due Date</th>
                                        <th className="px-3 py-3">Assignee</th>
                                        <th className="px-3 py-3">Subtasks</th>
                                        <th className="px-3 py-3 w-16">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredTasks.map(task => (
                                        <tr key={task.id} className="hover:bg-slate-50 transition-colors group">
                                            <td className="pl-6 pr-3 py-3 text-slate-300">
                                                <GripVertical size={14} />
                                            </td>
                                            <td className="px-3 py-3 max-w-[280px]">
                                                <div className="font-semibold text-slate-900 text-sm truncate">{task.title}</div>
                                                {task.description && (
                                                    <div className="text-xs text-slate-400 mt-0.5 truncate">{task.description}</div>
                                                )}
                                                {task.tags?.length > 0 && (
                                                    <div className="flex gap-1 mt-1 flex-wrap">
                                                        {task.tags.slice(0, 2).map(tag => (
                                                            <span key={tag} className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-medium flex items-center gap-0.5">
                                                                <Tag size={8} />{tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-3 py-3">
                                                <PriorityBadge priority={task.priority} />
                                            </td>
                                            <td className="px-3 py-3">
                                                <select
                                                    value={task.status}
                                                    onChange={e => handleStatusChange(task.id, e.target.value)}
                                                    disabled={updatingId === task.id}
                                                    className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 text-slate-700 disabled:opacity-50"
                                                >
                                                    <option>To Do</option>
                                                    <option>In Progress</option>
                                                    <option>Review</option>
                                                    <option>Completed</option>
                                                </select>
                                            </td>
                                            <td className="px-3 py-3">
                                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                                    <CalendarIcon size={13} />
                                                    <span>{task.dueDateFormatted}</span>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3">
                                                {task.assignee ? (
                                                    <div className="flex items-center gap-2">
                                                        <AssigneeAvatar name={task.assignee} size={26} />
                                                        <span className="text-xs text-slate-600 hidden xl:block truncate max-w-[80px]">{task.assignee}</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-slate-400 italic">Unassigned</span>
                                                )}
                                            </td>
                                            <td className="px-3 py-3">
                                                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                                    <CheckCircle2 size={13} />
                                                    <span>
                                                        {Array.isArray(task.subtasks)
                                                            ? `${task.subtasks.filter((s: any) => s.completed).length}/${task.subtasks.length}`
                                                            : '0/0'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-3 py-3">
                                                <button
                                                    onClick={() => handleDelete(task.id)}
                                                    disabled={deletingId === task.id}
                                                    className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-30"
                                                    title="Delete task"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}

                {/* ══ CALENDAR VIEW ════════════════════════════════════════════════════════ */}
                {!isLoading && activeTab === 'calendar' && (
                    <div className="flex flex-col flex-1 min-h-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                        {/* Calendar header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                            <div className="flex items-center gap-3">
                                <h2 className="text-lg font-bold text-slate-900">{monthLabel}</h2>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => setCalendarMonth(new Date(calYear, calMon - 1, 1))}
                                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>
                                    <button
                                        onClick={() => setCalendarMonth(new Date())}
                                        className="px-3 py-1 text-xs font-semibold text-blue-600 border border-blue-100 rounded-lg hover:bg-blue-50 transition-colors"
                                    >
                                        Today
                                    </button>
                                    <button
                                        onClick={() => setCalendarMonth(new Date(calYear, calMon + 1, 1))}
                                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                                {[
                                    { label: 'High', color: 'bg-red-500' },
                                    { label: 'Medium', color: 'bg-amber-500' },
                                    { label: 'Low', color: 'bg-emerald-500' },
                                ].map(({ label, color }) => (
                                    <div key={label} className="flex items-center gap-1.5">
                                        <span className={`w-3 h-3 rounded-full ${color}`} />
                                        <span>{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Calendar grid */}
                        <div className="flex-1 overflow-y-auto min-h-0">
                            <div className="grid grid-cols-7 border-t border-slate-100 min-w-[700px]">
                                {/* Day headers */}
                                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                    <div key={d} className="py-2 text-center text-[10px] font-bold text-slate-400 border-b border-r border-slate-100 bg-slate-50">
                                        {d}
                                    </div>
                                ))}

                                {/* Previous month filler */}
                                {Array.from({ length: firstDayOfMonth }, (_, i) => prevMonthDays - firstDayOfMonth + i + 1).map(d => (
                                    <div key={`prev-${d}`} className="min-h-[110px] p-2 border-b border-r border-slate-100 bg-slate-50/30">
                                        <span className="text-xs text-slate-300 font-medium">{d}</span>
                                    </div>
                                ))}

                                {/* Current month days */}
                                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                                    const isToday =
                                        day === today.getDate() &&
                                        calMon === today.getMonth() &&
                                        calYear === today.getFullYear();
                                    const dayTasks = getTasksForDay(day);

                                    return (
                                        <div
                                            key={day}
                                            className={`min-h-[110px] p-2 border-b border-r border-slate-100 transition-colors ${isToday ? 'bg-blue-50/40 ring-1 ring-blue-400 ring-inset' : 'hover:bg-slate-50/30'}`}
                                        >
                                            <div className="flex justify-between items-start mb-1.5">
                                                <span className={`text-xs font-bold ${isToday ? 'w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center' : 'text-slate-500'}`}>
                                                    {day}
                                                </span>
                                                {isToday && <span className="text-[8px] font-bold text-blue-600 bg-blue-100 px-1 rounded">TODAY</span>}
                                            </div>
                                            <div className="space-y-1">
                                                {dayTasks.slice(0, 3).map(task => (
                                                    <div
                                                        key={task.id}
                                                        className={`px-1.5 py-1 rounded text-[10px] font-semibold flex items-center gap-1 truncate ${task.priority === 'High' ? 'bg-red-50 text-red-700 border-l-2 border-red-400' :
                                                            task.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border-l-2 border-amber-400' :
                                                                'bg-emerald-50 text-emerald-700 border-l-2 border-emerald-400'}`}
                                                    >
                                                        <Clock size={8} className="flex-shrink-0" />
                                                        <span className="truncate">{task.title}</span>
                                                    </div>
                                                ))}
                                                {dayTasks.length > 3 && (
                                                    <span className="text-[9px] text-slate-400 font-medium pl-1">+{dayTasks.length - 3} more</span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}

                                {/* Next month filler */}
                                {(() => {
                                    const totalCells = firstDayOfMonth + daysInMonth;
                                    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
                                    return Array.from({ length: remaining }, (_, i) => i + 1).map(d => (
                                        <div key={`next-${d}`} className="min-h-[110px] p-2 border-b border-r border-slate-100 bg-slate-50/30">
                                            <span className="text-xs text-slate-300 font-medium">{d}</span>
                                        </div>
                                    ));
                                })()}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ── Right Sidebar: Task Summary ── */}
            <div className="w-72 border-l border-slate-200 pl-6 flex-shrink-0 hidden xl:flex flex-col gap-6 overflow-y-auto">
                {/* Summary cards */}
                <div>
                    <h2 className="text-base font-bold text-slate-900 mb-3">Summary</h2>
                    <div className="space-y-2">
                        {[
                            { label: 'Total Tasks', value: tasks.length, icon: FileText, color: 'text-slate-600 bg-slate-100' },
                            { label: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length, icon: Clock, color: 'text-blue-600 bg-blue-100' },
                            { label: 'Completed', value: tasks.filter(t => t.status === 'Completed').length, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-100' },
                            { label: 'High Priority', value: tasks.filter(t => t.priority === 'High').length, icon: AlertCircle, color: 'text-red-600 bg-red-100' },
                        ].map(({ label, value, icon: Icon, color }) => (
                            <div key={label} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl">
                                <div className="flex items-center gap-2">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
                                        <Icon size={16} />
                                    </div>
                                    <span className="text-sm font-medium text-slate-600">{label}</span>
                                </div>
                                <span className="text-lg font-bold text-slate-900">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent tasks */}
                <div>
                    <h2 className="text-base font-bold text-slate-900 mb-3">Recent Tasks</h2>
                    <div className="space-y-3">
                        {tasks.slice(0, 5).map(task => (
                            <div key={task.id} className="flex gap-3 items-start">
                                <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${priorityBar[task.priority] || 'bg-slate-300'}`} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-800 truncate">{task.title}</p>
                                    <div className="flex items-center gap-2 mt-0.5">
                                        <StatusBadge status={task.status} />
                                        <span className="text-xs text-slate-400">{task.dueDateFormatted}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {tasks.length === 0 && !isLoading && (
                            <p className="text-sm text-slate-400 text-center py-4">No tasks yet</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyTasks;
