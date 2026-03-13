import React, { useState, useEffect, useCallback } from 'react';
import {
    Search,
    Filter,
    Plus,
    MoreVertical,
    ChevronDown,
    RefreshCw,
    AlertCircle,
    Users,
    CheckCircle2,
    Clock,
    X,
    Mail,
    Briefcase,
    Building2,
    Phone,
    MapPin,
    Shield,
    User,
    Camera
} from 'lucide-react';

// ─── Add Member Modal ─────────────────────────────────────────────────────────

interface AddMemberModalProps {
    onClose: () => void;
}

const ROLES = ['Admin', 'Manager', 'Contributor', 'Viewer'];
const DEPARTMENTS = [
    'Product Development', 'Engineering', 'Design',
    'Quality Assurance', 'Marketing', 'Sales', 'Operations'
];

const AddMemberModal: React.FC<AddMemberModalProps> = ({ onClose }) => {
    const [form, setForm] = useState({
        name: '', email: '', phone: '', title: '',
        department: '', role: '', location: '', password: ''
    });
    const [activeTab, setActiveTab] = useState<'basic' | 'role' | 'contact'>('basic');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState('');
    const [success, setSuccess] = useState(false);

    const set = (field: string, value: string) => {
        setApiError('');
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        if (!form.name || !form.email || !form.password) {
            setApiError('Name, email, and password are required.');
            setActiveTab('basic');
            return;
        }
        if (!form.role || !form.department) {
            setApiError('Please select a role and department.');
            setActiveTab('role');
            return;
        }

        setIsSubmitting(true);
        setApiError('');
        try {
            const res = await fetch('http://localhost:5000/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                    title: form.title,
                    department: form.department,
                    role: form.role,
                    location: form.location,
                    phoneNumber: form.phone,
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setApiError(data.message || 'Failed to add member.');
            } else {
                setSuccess(true);
                setTimeout(() => onClose(), 1600);
            }
        } catch {
            setApiError('Server unreachable. Make sure the backend is running.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const initials = form.name
        ? form.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    const palette = [
        'from-violet-500 to-purple-600', 'from-blue-500 to-indigo-600',
        'from-emerald-500 to-teal-600', 'from-amber-500 to-orange-600',
    ];
    const gradient = palette[(form.name.charCodeAt(0) || 0) % palette.length];

    const tabs = [
        { id: 'basic', label: 'Basic Info', icon: User },
        { id: 'role', label: 'Role & Dept', icon: Shield },
        { id: 'contact', label: 'Contact', icon: Phone },
    ] as const;

    const isComplete = form.name && form.email && form.password && form.role && form.department;

    return (
        // Backdrop
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(15, 23, 42, 0.55)', backdropFilter: 'blur(6px)' }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
                style={{ animation: 'slideUp 0.25s ease' }}
            >
                {/* ── Gradient Header ── */}
                <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-6 pt-6 pb-10">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold text-white">Add Team Member</h2>
                            <p className="text-blue-200 text-sm mt-0.5">Fill in the details below to invite a new member</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-xl transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Avatar Preview */}
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div
                                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-2xl font-bold shadow-lg border-2 border-white/30`}
                            >
                                {initials}
                            </div>
                            <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow text-blue-600">
                                <Camera size={12} />
                            </button>
                        </div>
                        <div>
                            <p className="text-white font-semibold text-base">
                                {form.name || <span className="text-blue-200 font-normal">Full name...</span>}
                            </p>
                            <p className="text-blue-200 text-sm mt-0.5">
                                {form.title || form.role || <span className="italic">Role / Title</span>}
                            </p>
                            {form.department && (
                                <span className="inline-block mt-1.5 px-2 py-0.5 bg-white/20 text-white text-[10px] font-bold rounded-full">
                                    {form.department}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── Tab Nav ── */}
                <div className="flex border-b border-slate-100 -mt-5 relative z-10 bg-white rounded-t-2xl">
                    {tabs.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => setActiveTab(id)}
                            className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all border-b-2 ${activeTab === id
                                ? 'text-blue-600 border-blue-600'
                                : 'text-slate-400 border-transparent hover:text-slate-600'
                                }`}
                        >
                            <Icon size={15} />
                            <span>{label}</span>
                        </button>
                    ))}
                </div>

                {/* ── Tab Content ── */}
                <div className="p-6 space-y-4 min-h-[260px]">

                    {/* Tab 1: Basic Info */}
                    {activeTab === 'basic' && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                        <input
                                            type="text"
                                            value={form.name}
                                            onChange={e => set('name', e.target.value)}
                                            placeholder="e.g. Sarah Johnson"
                                            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                                        Email Address <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                        <input
                                            type="email"
                                            value={form.email}
                                            onChange={e => set('email', e.target.value)}
                                            placeholder="name@company.com"
                                            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Job Title</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                        <input
                                            type="text"
                                            value={form.title}
                                            onChange={e => set('title', e.target.value)}
                                            placeholder="e.g. Senior Designer"
                                            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Password</label>
                                    <div className="relative">
                                        <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                        <input
                                            type="password"
                                            value={form.password}
                                            onChange={e => set('password', e.target.value)}
                                            placeholder="Set a temporary password"
                                            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                                        />
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Tab 2: Role & Department */}
                    {activeTab === 'role' && (
                        <>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-2">
                                    Role <span className="text-red-500">*</span>
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    {ROLES.map(role => (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => set('role', role)}
                                            className={`flex items-center gap-2 px-4 py-3 border-2 rounded-xl text-sm font-semibold transition-all ${form.role === role
                                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                                                }`}
                                        >
                                            <Shield size={14} className={form.role === role ? 'text-blue-600' : 'text-slate-400'} />
                                            {role}
                                            {form.role === role && (
                                                <CheckCircle2 size={14} className="ml-auto text-blue-600" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-4">
                                <label className="block text-xs font-semibold text-slate-600 mb-2">
                                    Department <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                    <select
                                        value={form.department}
                                        onChange={e => set('department', e.target.value)}
                                        className="w-full appearance-none pl-9 pr-8 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-white text-slate-700"
                                    >
                                        <option value="">Select department...</option>
                                        {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={15} />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Tab 3: Contact */}
                    {activeTab === 'contact' && (
                        <>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                    <input
                                        type="tel"
                                        value={form.phone}
                                        onChange={e => set('phone', e.target.value)}
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
                                    <input
                                        type="text"
                                        value={form.location}
                                        onChange={e => set('location', e.target.value)}
                                        placeholder="e.g. New York, NY"
                                        className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                                    />
                                </div>
                            </div>

                            {/* Send invite option */}
                            <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Send Email Invite</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Send login instructions to the member</p>
                                </div>
                                <button
                                    type="button"
                                    className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors bg-blue-600"
                                >
                                    <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                                </button>
                            </div>
                        </>
                    )}
                </div>

                {/* ── API Error Banner ── */}
                {apiError && (
                    <div className="mx-6 mt-4 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                        <AlertCircle size={16} className="flex-shrink-0" />
                        <span>{apiError}</span>
                        <button onClick={() => setApiError('')} className="ml-auto text-red-400 hover:text-red-600"><X size={14} /></button>
                    </div>
                )}

                {/* ── Success Banner ── */}
                {success && (
                    <div className="mx-6 mt-4 flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium">
                        <CheckCircle2 size={16} className="flex-shrink-0" />
                        <span>{form.name} has been added to the team! 🎉</span>
                    </div>
                )}

                {/* ── Progress dots ── */}
                <div className="flex justify-center gap-1.5 pb-2">
                    {tabs.map(t => (
                        <div
                            key={t.id}
                            className={`rounded-full transition-all ${activeTab === t.id ? 'w-6 h-2 bg-blue-600' : 'w-2 h-2 bg-slate-200'}`}
                        />
                    ))}
                </div>

                {/* ── Footer Actions ── */}
                <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-100">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl hover:bg-white transition-all"
                    >
                        Cancel
                    </button>

                    <div className="flex items-center gap-2">
                        {activeTab !== 'basic' && (
                            <button
                                onClick={() => setActiveTab(activeTab === 'contact' ? 'role' : 'basic')}
                                className="px-4 py-2.5 text-sm font-semibold text-slate-600 border border-slate-200 rounded-xl hover:bg-white transition-all"
                            >
                                Back
                            </button>
                        )}
                        {activeTab !== 'contact' ? (
                            <button
                                onClick={() => setActiveTab(activeTab === 'basic' ? 'role' : 'contact')}
                                className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-sm"
                            >
                                Next →
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                disabled={!isComplete || isSubmitting}
                                className={`flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white rounded-xl transition-all shadow-sm ${isComplete && !isSubmitting
                                        ? 'bg-emerald-600 hover:bg-emerald-700'
                                        : 'bg-slate-300 cursor-not-allowed'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <><RefreshCw size={15} className="animate-spin" /> Adding...</>
                                ) : (
                                    <><Plus size={16} /> Add Member</>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Slide up animation */}
            <style>{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(24px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }
            `}</style>
        </div>
    );
};

// ─── Types ───────────────────────────────────────────────────────────────────

interface Member {
    id: number;
    name: string;
    email: string;
    title: string;
    department: string;
    // computed from tasks
    assignedTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    overdueTasks: number;
    completionRate: number;
    // UI helpers
    role: string;
    roleColor: string;
    status: string;
    statusColor: string;
}

interface Task {
    id: number;
    title: string;
    assignee: string;
    status: string;
    priority: string;
    dueDate: string | null;
}

// ─── Avatar ──────────────────────────────────────────────────────────────────
const Avatar = ({ name, size = 48 }: { name: string; size?: number }) => {
    const initials = name
        ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : '?';
    const palette = [
        'from-violet-500 to-purple-600',
        'from-blue-500 to-indigo-600',
        'from-emerald-500 to-teal-600',
        'from-amber-500 to-orange-600',
        'from-pink-500 to-rose-600',
        'from-cyan-500 to-blue-600',
    ];
    const gradient = palette[(name?.charCodeAt(0) ?? 0) % palette.length];
    return (
        <div
            style={{ width: size, height: size, fontSize: size * 0.35 }}
            className={`bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-md`}
        >
            {initials}
        </div>
    );
};

// ─── Department → role mapping ────────────────────────────────────────────────
const getRoleFromDept = (dept: string): { role: string; roleColor: string } => {
    const map: Record<string, { role: string; roleColor: string }> = {
        'Product Development': { role: 'Admin', roleColor: 'bg-purple-100 text-purple-700' },
        'Design': { role: 'Admin', roleColor: 'bg-purple-100 text-purple-700' },
        'Engineering': { role: 'Manager', roleColor: 'bg-blue-100 text-blue-700' },
        'Quality Assurance': { role: 'Contributor', roleColor: 'bg-green-100 text-green-700' },
        'Marketing': { role: 'Contributor', roleColor: 'bg-amber-100 text-amber-700' },
    };
    return map[dept] ?? { role: 'Contributor', roleColor: 'bg-slate-100 text-slate-600' };
};

// ─── Main Component ───────────────────────────────────────────────────────────
const Team = () => {
    const [members, setMembers] = useState<Member[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterRole, setFilterRole] = useState('');
    const [filterDept, setFilterDept] = useState('');
    const [sortBy, setSortBy] = useState<'name' | 'tasks' | 'completion'>('name');
    const [showAddModal, setShowAddModal] = useState(false);

    // ── Fetch users + tasks ───────────────────────────────────────────────────
    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError('');
        try {
            const [usersRes, tasksRes] = await Promise.all([
                fetch('http://localhost:5000/api/users'),
                fetch('http://localhost:5000/api/tasks'),
            ]);

            if (!usersRes.ok || !tasksRes.ok) throw new Error('Server error');

            const usersData = await usersRes.json();
            const tasksData: Task[] = await tasksRes.json();
            setTasks(tasksData);

            const now = new Date();

            const enriched: Member[] = usersData.map((u: any) => {
                const memberTasks = tasksData.filter(
                    t => t.assignee?.toLowerCase() === u.name?.toLowerCase()
                );
                const completed = memberTasks.filter(t => t.status === 'Completed').length;
                const inProgress = memberTasks.filter(t => t.status === 'In Progress').length;
                const overdue = memberTasks.filter(t => {
                    if (!t.dueDate || t.status === 'Completed') return false;
                    return new Date(t.dueDate) < now;
                }).length;
                const rate = memberTasks.length > 0
                    ? Math.round((completed / memberTasks.length) * 100)
                    : 0;
                const { role, roleColor } = getRoleFromDept(u.department);

                return {
                    id: u.id,
                    name: u.name,
                    email: u.email,
                    title: u.title || 'Team Member',
                    department: u.department || 'General',
                    assignedTasks: memberTasks.length,
                    completedTasks: completed,
                    inProgressTasks: inProgress,
                    overdueTasks: overdue,
                    completionRate: rate,
                    role,
                    roleColor,
                    status: 'Active',
                    statusColor: 'bg-green-100 text-green-700',
                };
            });

            setMembers(enriched);
        } catch {
            setError('Unable to connect to server. Make sure the backend is running.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    // ── Derived ───────────────────────────────────────────────────────────────
    const departments = [...new Set(members.map(m => m.department))].filter(Boolean);

    const filtered = members
        .filter(m => {
            const q = searchQuery.toLowerCase();
            const matchSearch = !q || m.name.toLowerCase().includes(q) ||
                m.email.toLowerCase().includes(q) ||
                m.department.toLowerCase().includes(q) ||
                m.title.toLowerCase().includes(q);
            const matchRole = !filterRole || m.role === filterRole;
            const matchDept = !filterDept || m.department === filterDept;
            return matchSearch && matchRole && matchDept;
        })
        .sort((a, b) => {
            if (sortBy === 'tasks') return b.assignedTasks - a.assignedTasks;
            if (sortBy === 'completion') return b.completionRate - a.completionRate;
            return a.name.localeCompare(b.name);
        });

    // Total summary stats
    const totalTasks = tasks.length;
    const totalCompleted = tasks.filter(t => t.status === 'Completed').length;
    const avgCompletion = members.length
        ? Math.round(members.reduce((s, m) => s + m.completionRate, 0) / members.length)
        : 0;

    // Dept distribution for the pie chart
    const deptCounts = departments.map(dept => ({
        dept,
        count: members.filter(m => m.department === dept).length,
    }));
    const total = deptCounts.reduce((s, d) => s + d.count, 0);
    const pieColors = ['#8b5cf6', '#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#06b6d4'];

    let cumulativePercent = 0;
    const segments = deptCounts.map((d, i) => {
        const pct = total > 0 ? (d.count / total) * 100 : 0;
        const start = cumulativePercent;
        cumulativePercent += pct;
        return { ...d, pct: Math.round(pct), start, color: pieColors[i % pieColors.length] };
    });

    const conicGradient = segments
        .map(s => `${s.color} ${s.start.toFixed(1)}% ${(s.start + s.pct).toFixed(1)}%`)
        .join(', ');

    // Bar chart: top 8 members by task count
    const barMembers = [...members]
        .sort((a, b) => b.assignedTasks - a.assignedTasks)
        .slice(0, 8);
    const maxBar = Math.max(...barMembers.map(m => m.assignedTasks), 1);

    return (
        <div className="flex flex-col h-full overflow-y-auto">

            {/* ── Header ── */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Team Management</h1>
                    <p className="text-slate-500 mt-0.5 text-sm">
                        {isLoading ? 'Loading...' : `${members.length} members · ${totalTasks} total tasks`}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchData}
                        disabled={isLoading}
                        className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-300 transition-colors"
                        title="Refresh"
                    >
                        <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors bg-white text-sm font-medium">
                        <Filter size={16} />
                        <span>Integrations</span>
                    </button>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm hover:shadow-md"
                    >
                        <Plus size={16} />
                        <span>Add Member</span>
                    </button>
                </div>
            </div>

            {/* ── Error ── */}
            {error && (
                <div className="flex items-center gap-3 p-4 mb-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                    <AlertCircle size={18} className="flex-shrink-0" />
                    <span>{error}</span>
                    <button onClick={fetchData} className="ml-auto font-semibold hover:underline">Retry</button>
                </div>
            )}

            {/* ── Search & Filters ── */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-wrap gap-3 items-center justify-between">
                <div className="relative flex-1 min-w-[240px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="Search by name, email, department..."
                        className="w-full pl-10 pr-10 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 text-sm"
                    />
                    {searchQuery && (
                        <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            <X size={14} />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                    {/* Role filter */}
                    <div className="relative">
                        <select
                            value={filterRole}
                            onChange={e => setFilterRole(e.target.value)}
                            className="appearance-none bg-white border border-slate-200 text-slate-700 text-sm pl-3 pr-8 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                        >
                            <option value="">All Roles</option>
                            <option>Admin</option>
                            <option>Manager</option>
                            <option>Contributor</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                    </div>

                    {/* Department filter */}
                    <div className="relative">
                        <select
                            value={filterDept}
                            onChange={e => setFilterDept(e.target.value)}
                            className="appearance-none bg-white border border-slate-200 text-slate-700 text-sm pl-3 pr-8 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                        >
                            <option value="">All Departments</option>
                            {departments.map(d => <option key={d}>{d}</option>)}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                    </div>

                    {/* Sort */}
                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value as any)}
                            className="appearance-none bg-white border border-slate-200 text-slate-700 text-sm pl-3 pr-8 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                        >
                            <option value="name">Sort by Name</option>
                            <option value="tasks">Sort by Tasks</option>
                            <option value="completion">Sort by Completion</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={14} />
                    </div>

                    {(filterRole || filterDept || searchQuery) && (
                        <button
                            onClick={() => { setFilterRole(''); setFilterDept(''); setSearchQuery(''); }}
                            className="flex items-center gap-1 px-3 py-2 text-sm text-red-500 border border-red-100 rounded-lg hover:bg-red-50 transition-colors"
                        >
                            <X size={14} /> Clear
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

                {/* ── Left Sidebar ── */}
                <div className="xl:col-span-1 space-y-5">

                    {/* Team Stats — LIVE from API */}
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 mb-4">Team Stats</h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Total Members', value: members.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
                                { label: 'Total Tasks', value: totalTasks, icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-100' },
                                { label: 'Completed', value: totalCompleted, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
                                { label: 'Avg Completion', value: `${avgCompletion}%`, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100' },
                            ].map(({ label, value, icon: Icon, color, bg }) => (
                                <div key={label} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
                                            <Icon size={15} className={color} />
                                        </div>
                                        <span className="text-slate-500 text-sm">{label}</span>
                                    </div>
                                    <span className={`text-lg font-bold ${color}`}>{isLoading ? '—' : value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Department Distribution — LIVE pie chart */}
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 mb-4">Dept. Distribution</h3>
                        {!isLoading && segments.length > 0 ? (
                            <>
                                <div className="relative w-36 h-36 mx-auto mb-4">
                                    <div
                                        className="w-full h-full rounded-full"
                                        style={{ background: `conic-gradient(${conicGradient})` }}
                                    />
                                    <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                                        <span className="text-xs font-bold text-slate-600 text-center">{members.length}<br /><span className="font-normal text-slate-400">members</span></span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {segments.map((s, i) => (
                                        <div key={s.dept} className="flex items-center gap-2 text-xs">
                                            <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: pieColors[i % pieColors.length] }} />
                                            <span className="text-slate-600 truncate flex-1">{s.dept}</span>
                                            <span className="font-bold text-slate-700">{s.pct}%</span>
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="h-32 bg-slate-100 rounded-full w-32 mx-auto animate-pulse" />
                        )}
                    </div>

                    {/* Activity Heatmap (decorative) */}
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-sm font-bold text-slate-900 mb-4">Activity Heatmap</h3>
                        <div className="flex gap-2">
                            <div className="flex flex-col gap-1.5 text-[10px] text-slate-400 justify-around">
                                <span>Week 4</span>
                                <span>Week 3</span>
                                <span>Week 2</span>
                                <span>Week 1</span>
                            </div>
                            <div className="flex-1 grid grid-cols-7 gap-1">
                                {[...Array(28)].map((_, i) => {
                                    const levels = [0.1, 0.25, 0.5, 0.75, 1.0];
                                    const level = levels[Math.floor(Math.random() * levels.length)];
                                    return (
                                        <div
                                            key={i}
                                            className="h-4 rounded-sm bg-blue-500"
                                            style={{ opacity: level }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 mt-2 pl-10">
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                                <span key={i}>{d}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Member Cards — LIVE from API ── */}
                <div className="xl:col-span-3 space-y-4">
                    {/* Loading Skeleton */}
                    {isLoading && [1, 2, 3].map(i => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-200 animate-pulse" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-40 bg-slate-200 rounded animate-pulse" />
                                    <div className="h-3 w-56 bg-slate-100 rounded animate-pulse" />
                                </div>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full animate-pulse" />
                        </div>
                    ))}

                    {/* Empty state */}
                    {!isLoading && filtered.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-slate-400 bg-white rounded-xl border border-slate-200">
                            <Users size={48} className="mb-3 opacity-30" />
                            <p className="font-medium">No team members found</p>
                            <p className="text-sm mt-1">Try adjusting your search or filters</p>
                        </div>
                    )}

                    {/* Member Cards */}
                    {!isLoading && filtered.map(member => (
                        <div key={member.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                            <div className="flex flex-col md:flex-row gap-5 items-start md:items-center">

                                {/* Avatar + Info */}
                                <div className="flex items-start gap-4 flex-1 min-w-0">
                                    <div className="relative flex-shrink-0">
                                        <Avatar name={member.name} size={48} />
                                        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-green-500" />
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-bold text-slate-900 truncate">{member.name}</h3>
                                        <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-0.5 truncate">
                                            <Mail size={11} />
                                            <span className="truncate">{member.email}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-0.5 truncate">
                                            <Building2 size={11} />
                                            <span className="truncate">{member.title} · {member.department}</span>
                                        </div>
                                        <div className="flex gap-2 mt-2 flex-wrap">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${member.roleColor}`}>
                                                {member.role}
                                            </span>
                                            <span className="flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-green-100 text-green-700">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                                Active
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Task Stats — LIVE */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 w-full md:w-auto">
                                    {[
                                        { label: 'Assigned', value: member.assignedTasks, color: 'text-slate-900' },
                                        { label: 'Completed', value: member.completedTasks, color: 'text-emerald-600' },
                                        { label: 'In Progress', value: member.inProgressTasks, color: 'text-blue-600' },
                                        { label: 'Overdue', value: member.overdueTasks, color: member.overdueTasks > 0 ? 'text-red-500' : 'text-slate-400' },
                                    ].map(({ label, value, color }) => (
                                        <div key={label} className="text-center md:text-left">
                                            <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">{label}</p>
                                            <p className={`text-xl font-bold ${color}`}>{value}</p>
                                        </div>
                                    ))}
                                </div>

                                <button className="hidden md:block text-slate-300 hover:text-slate-500 transition-colors ml-2">
                                    <MoreVertical size={18} />
                                </button>
                            </div>

                            {/* Workload Progress Bar — LIVE */}
                            <div className="mt-5">
                                <div className="flex justify-between items-center mb-1.5">
                                    <span className="text-xs font-semibold text-slate-500">Completion Rate</span>
                                    <span className="text-xs font-bold text-slate-700">
                                        {member.completedTasks}/{member.assignedTasks} tasks
                                        {' '}
                                        <span className={`ml-1 ${member.completionRate >= 80 ? 'text-emerald-600' : member.completionRate >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                                            ({member.completionRate}%)
                                        </span>
                                    </span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-700 ${member.completionRate >= 80 ? 'bg-emerald-500' : member.completionRate >= 50 ? 'bg-amber-500' : member.completionRate > 0 ? 'bg-red-400' : 'bg-slate-200'}`}
                                        style={{ width: `${member.completionRate || (member.assignedTasks > 0 ? 2 : 0)}%` }}
                                    />
                                </div>
                                {member.assignedTasks === 0 && (
                                    <p className="text-[10px] text-slate-400 mt-1">No tasks assigned yet</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Bar Chart: Tasks by Member — LIVE ── */}
            <div className="mt-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-sm font-bold text-slate-900">Assigned Tasks by Member</h3>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Assigned</div>
                        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Completed</div>
                    </div>
                </div>
                {isLoading ? (
                    <div className="h-40 flex items-end gap-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="flex-1 bg-slate-100 rounded-t-md animate-pulse" style={{ height: `${30 + i * 15}%` }} />
                        ))}
                    </div>
                ) : barMembers.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-10">No data to display</p>
                ) : (
                    <div className="h-48 flex items-end gap-3">
                        {barMembers.map(member => {
                            const assignedH = maxBar > 0 ? (member.assignedTasks / maxBar) * 100 : 0;
                            const completedH = member.assignedTasks > 0 ? (member.completedTasks / member.assignedTasks) * assignedH : 0;
                            const firstName = member.name.split(' ')[0];
                            return (
                                <div key={member.id} className="flex-1 flex flex-col items-center gap-2 group min-w-0">
                                    <div className="w-full bg-slate-50 rounded-t-sm relative h-full flex items-end gap-0.5">
                                        {/* Assigned bar */}
                                        <div
                                            className="flex-1 bg-blue-100 hover:bg-blue-200 rounded-t-sm transition-all relative"
                                            style={{ height: `${assignedH}%` }}
                                        >
                                            <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-10 pointer-events-none">
                                                {member.assignedTasks} assigned
                                            </div>
                                        </div>
                                        {/* Completed bar */}
                                        <div
                                            className="flex-1 bg-emerald-400 hover:bg-emerald-500 rounded-t-sm transition-all relative"
                                            style={{ height: `${completedH}%` }}
                                        >
                                            <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-10 pointer-events-none">
                                                {member.completedTasks} done
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-slate-500 font-medium truncate w-full text-center">{firstName}</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* ── Add Member Modal ── */}
            {showAddModal && (
                <AddMemberModal onClose={() => setShowAddModal(false)} />
            )}
        </div>
    );
};

export default Team;
