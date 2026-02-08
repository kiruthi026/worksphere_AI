import { useState } from 'react';
import {
    Eye,
    RotateCcw,
    Check,
    Info,
    Bold,
    Italic,
    Link as LinkIcon,
    Calendar,
    ChevronDown,
    User,
    Plus,
    Trash2,
    Paperclip,
    UploadCloud,
    FileText,
    MessageSquare,
    Globe,
    Users,
    Lock,
    X
} from 'lucide-react';

const CreateTask = () => {
    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('');
    const [status, setStatus] = useState('To Do');
    const [dueDate, setDueDate] = useState('');
    const [assignee, setAssignee] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [recurrence, setRecurrence] = useState('None');
    const [reminder, setReminder] = useState('');

    // Attachments & Resources state
    const [attachments, setAttachments] = useState<Array<{
        id: string;
        name: string;
        size: string;
        type: string;
    }>>([]);
    const [links, setLinks] = useState<string[]>([]);
    const [linkInput, setLinkInput] = useState('');

    // Collaboration state
    const [comments, setComments] = useState<Array<{
        id: string;
        text: string;
        author: string;
        timestamp: string;
    }>>([]);
    const [commentInput, setCommentInput] = useState('');
    const [taggedMembers, setTaggedMembers] = useState<string[]>([]);

    // Settings state
    const [visibility, setVisibility] = useState('public');
    const [autoAssign, setAutoAssign] = useState(false);
    const [notifications, setNotifications] = useState(true);

    // UI state
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Subtask state management
    const [subtasks, setSubtasks] = useState<Array<{
        id: string;
        title: string;
        dueDate: string;
        completed: boolean;
    }>>([
        { id: '1', title: 'Research design patterns', dueDate: '', completed: false },
        { id: '2', title: 'Create wireframes', dueDate: '', completed: false }
    ]);

    // Add new subtask
    const addSubtask = () => {
        const newSubtask = {
            id: Date.now().toString(),
            title: '',
            dueDate: '',
            completed: false
        };
        setSubtasks([...subtasks, newSubtask]);
    };

    // Delete subtask
    const deleteSubtask = (id: string) => {
        setSubtasks(subtasks.filter(st => st.id !== id));
    };

    // Update subtask
    const updateSubtask = (id: string, field: 'title' | 'dueDate' | 'completed', value: string | boolean) => {
        setSubtasks(subtasks.map(st =>
            st.id === id ? { ...st, [field]: value } : st
        ));
    };

    // Handle form submission
    const handleCreateTask = async () => {
        // Validate required fields
        if (!title.trim()) {
            setError('Task title is required');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title,
                    description,
                    priority: priority || 'Medium',
                    status,
                    dueDate: dueDate || null,
                    assignee,
                    tags,
                    subtasks,
                    recurrence,
                    reminder,
                    visibility,
                    autoAssign,
                    notifications,
                    createdBy: 'kiruthika' // You can get this from user context
                }),
            });

            const data = await response.json();

            if (response.ok) {
                alert('Task created successfully!');
                // Reset form
                handleReset();
            } else {
                setError(data.message || 'Failed to create task');
            }
        } catch (err) {
            setError('Unable to connect to server. Please try again.');
            console.error('Error creating task:', err);
        } finally {
            setIsLoading(false);
        }
    };

    // Reset form
    const handleReset = () => {
        setTitle('');
        setDescription('');
        setPriority('');
        setStatus('To Do');
        setDueDate('');
        setAssignee('');
        setTags([]);
        setRecurrence('None');
        setReminder('');
        setVisibility('public');
        setAutoAssign(false);
        setNotifications(true);
        setSubtasks([]);
        setError('');
    };


    return (
        <div className="flex flex-col h-full overflow-y-auto bg-gray-50">
            {/* Top Action Header */}
            <div className="sticky top-0 z-10 bg-gray-50 pt-1 pb-4 mb-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-slate-900">Create New Task</h1>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-white transition-colors bg-white shadow-sm"
                    >
                        <Eye size={18} />
                        <span>Preview</span>
                    </button>
                    <button
                        onClick={handleReset}
                        type="button"
                        className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-white transition-colors bg-white shadow-sm"
                    >
                        <RotateCcw size={18} />
                        <span>Reset</span>
                    </button>
                    <button
                        onClick={handleCreateTask}
                        disabled={isLoading}
                        type="button"
                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Check size={18} />
                        <span>{isLoading ? 'Creating...' : 'Create Task'}</span>
                    </button>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 pb-8">
                {/* Main Content - Left Column (2/3 width) */}
                <div className="xl:col-span-2 space-y-6">

                    {/* Basic Information */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-6 text-blue-600">
                            <Info size={20} />
                            <h2 className="font-bold text-lg text-slate-900">Basic Information</h2>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Task Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Enter task title..."
                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                                <div className="border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                                    <textarea
                                        rows={4}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Add a detailed description of the task..."
                                        className="w-full px-4 py-3 resize-none focus:outline-none"
                                    ></textarea>
                                    <div className="bg-slate-50 px-3 py-2 border-t border-slate-200 flex gap-2">
                                        <button className="p-1 hover:bg-slate-200 rounded text-slate-500"><Bold size={16} /></button>
                                        <button className="p-1 hover:bg-slate-200 rounded text-slate-500"><Italic size={16} /></button>
                                        <button className="p-1 hover:bg-slate-200 rounded text-slate-500"><LinkIcon size={16} /></button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Priority <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={priority}
                                            onChange={(e) => setPriority(e.target.value)}
                                            className="w-full appearance-none bg-white border border-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="">Select priority</option>
                                            <option value="High">High</option>
                                            <option value="Medium">Medium</option>
                                            <option value="Low">Low</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Status <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={status}
                                            onChange={(e) => setStatus(e.target.value)}
                                            className="w-full appearance-none bg-white border border-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="To Do">To Do</option>
                                            <option value="In Progress">In Progress</option>
                                            <option value="Review">Review</option>
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Due Date <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            className="w-full bg-white border border-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-500"
                                        />
                                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Assignee</label>
                                <div className="relative">
                                    <select
                                        value={assignee}
                                        onChange={(e) => setAssignee(e.target.value)}
                                        className="w-full appearance-none bg-white border border-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select team member</option>
                                        <option value="Sarah Johnson">Sarah Johnson</option>
                                        <option value="Michael Chen">Michael Chen</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                </div>
                                <p className="text-xs text-blue-500 mt-1.5 flex items-center gap-1">
                                    <Info size={12} />
                                    <span>Alex Johnson has the lightest workload this week</span>
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Tags</label>
                                <div className="w-full px-2 py-2 bg-white border border-slate-200 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent flex flex-wrap gap-2">
                                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                                        Design <button><X size={12} /></button>
                                    </span>
                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                                        Frontend <button><X size={12} /></button>
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Add tags..."
                                        className="flex-1 py-1 px-2 focus:outline-none text-sm min-w-[80px]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Subtasks */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2 text-purple-600">
                                <FileText size={20} />
                                <h2 className="font-bold text-lg text-slate-900">Subtasks</h2>
                            </div>
                            <button
                                onClick={addSubtask}
                                type="button"
                                className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                            >
                                <Plus size={16} /> Add Subtask
                            </button>
                        </div>

                        <div className="space-y-3">
                            {subtasks.map((subtask) => (
                                <div key={subtask.id} className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-100 rounded-lg group hover:border-slate-200 transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={subtask.completed}
                                        onChange={(e) => updateSubtask(subtask.id, 'completed', e.target.checked)}
                                        className="mt-1.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <div className="flex-1 space-y-2">
                                        <input
                                            type="text"
                                            value={subtask.title}
                                            onChange={(e) => updateSubtask(subtask.id, 'title', e.target.value)}
                                            className="w-full bg-transparent border-none p-0 text-sm font-medium focus:ring-0 placeholder-slate-400"
                                            placeholder="Subtask title"
                                        />
                                        <div className="flex items-center gap-2 text-xs text-slate-400">
                                            <Calendar size={12} />
                                            <input
                                                type="date"
                                                value={subtask.dueDate}
                                                onChange={(e) => updateSubtask(subtask.id, 'dueDate', e.target.value)}
                                                className="bg-transparent border-none p-0 text-xs focus:ring-0 text-slate-400"
                                            />
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => deleteSubtask(subtask.id)}
                                        type="button"
                                        className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            <button
                                onClick={addSubtask}
                                type="button"
                                className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-500 hover:bg-slate-50 hover:border-slate-400 transition-all text-sm font-medium flex items-center justify-center gap-2"
                            >
                                <Plus size={16} /> Add another subtask
                            </button>
                        </div>
                    </div>

                    {/* Attachments & Resources */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-6 text-orange-600">
                            <Paperclip size={20} />
                            <h2 className="font-bold text-lg text-slate-900">Attachments & Resources</h2>
                        </div>

                        <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer mb-4">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm text-blue-600">
                                <UploadCloud size={20} />
                            </div>
                            <p className="text-sm font-medium text-slate-900">Drag and drop files here</p>
                            <p className="text-xs text-slate-500 mt-1">or click to browse</p>
                            <button className="mt-3 px-4 py-1.5 bg-white border border-slate-200 rounded-md text-sm font-medium text-blue-600 hover:text-blue-700 shadow-sm">
                                Browse Files
                            </button>
                        </div>

                        {/* File Item */}
                        <div className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-lg mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-900">project-brief.pdf</p>
                                    <p className="text-xs text-slate-500">2.4 MB</p>
                                </div>
                            </div>
                            <button className="text-slate-400 hover:text-slate-600">
                                <X size={16} />
                            </button>
                        </div>

                        {/* Add Link */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Add Link</label>
                            <div className="flex">
                                <input
                                    type="text"
                                    placeholder="https://example.com/resource"
                                    className="flex-1 px-4 py-2 bg-white border border-slate-200 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <button className="px-3 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700">
                                    <Plus size={20} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Collaboration */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-6 text-green-600">
                            <MessageSquare size={20} />
                            <h2 className="font-bold text-lg text-slate-900">Collaboration</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Add Comment</label>
                                <textarea
                                    rows={3}
                                    placeholder="Type @ to mention team members..."
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                ></textarea>
                            </div>

                            <div className="flex justify-between items-center">
                                <div className="flex gap-2 text-slate-400">
                                    <Paperclip size={16} className="cursor-pointer hover:text-slate-600" />
                                    <LinkIcon size={16} className="cursor-pointer hover:text-slate-600" />
                                    <User size={16} className="cursor-pointer hover:text-slate-600" />
                                </div>
                                <button className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
                                    Add Comment
                                </button>
                            </div>

                            <hr className="border-slate-100 my-4" />

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Tag Team Members</label>
                                <div className="flex items-start gap-2">
                                    <div className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" className="w-5 h-5 rounded-full" alt="Sarah" />
                                        <span className="text-sm font-medium text-slate-700">Sarah Williams</span>
                                        <button className="ml-1 text-slate-400 hover:text-slate-600"><X size={14} /></button>
                                    </div>
                                    <button className="px-3 py-1.5 border border-dashed border-slate-300 rounded-full text-slate-500 hover:bg-slate-50 text-sm flex items-center gap-1">
                                        <Plus size={14} /> Add Member
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-semibold text-slate-700">Send Notifications</p>
                                    <p className="text-xs text-slate-500">Alert assigned users when task is created</p>
                                </div>
                                <button
                                    onClick={() => setNotifications(!notifications)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications ? 'bg-blue-600' : 'bg-slate-200'}`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : 'translate-x-1'}`}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar - Right Column (1/3 width) */}
                <div className="xl:col-span-1 space-y-6">
                    {/* Task Settings */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex items-center gap-2 mb-6 text-slate-700">
                            <SettingsIcon size={20} />
                            <h2 className="font-bold text-lg text-slate-900">Task Settings</h2>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Recurrence</label>
                                <div className="relative">
                                    <select
                                        value={recurrence}
                                        onChange={(e) => setRecurrence(e.target.value)}
                                        className="w-full appearance-none bg-white border border-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="None">None</option>
                                        <option value="Daily">Daily</option>
                                        <option value="Weekly">Weekly</option>
                                        <option value="Monthly">Monthly</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Reminder</label>
                                <div className="relative">
                                    <select
                                        value={reminder}
                                        onChange={(e) => setReminder(e.target.value)}
                                        className="w-full appearance-none bg-white border border-slate-200 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">No reminder</option>
                                        <option value="1 hour before">1 hour before</option>
                                        <option value="1 day before">1 day before</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-3">Visibility</label>
                                <div className="space-y-3">
                                    <label className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-all ${visibility === 'public' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-200 hover:bg-slate-50'}`}>
                                        <div className="mt-0.5">
                                            <input
                                                type="radio"
                                                name="visibility"
                                                checked={visibility === 'public'}
                                                onChange={() => setVisibility('public')}
                                                className="text-blue-600 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 font-medium text-slate-900">
                                                <Globe size={16} className="text-slate-500" /> Public
                                            </div>
                                            <p className="text-xs text-slate-500 mt-0.5">Everyone can view</p>
                                        </div>
                                    </label>

                                    <label className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-all ${visibility === 'team' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-200 hover:bg-slate-50'}`}>
                                        <div className="mt-0.5">
                                            <input
                                                type="radio"
                                                name="visibility"
                                                checked={visibility === 'team'}
                                                onChange={() => setVisibility('team')}
                                                className="text-blue-600 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 font-medium text-slate-900">
                                                <Users size={16} className="text-slate-500" /> Team Only
                                            </div>
                                            <p className="text-xs text-slate-500 mt-0.5">Team members only</p>
                                        </div>
                                    </label>

                                    <label className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-all ${visibility === 'private' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-200 hover:bg-slate-50'}`}>
                                        <div className="mt-0.5">
                                            <input
                                                type="radio"
                                                name="visibility"
                                                checked={visibility === 'private'}
                                                onChange={() => setVisibility('private')}
                                                className="text-blue-600 focus:ring-blue-500"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 font-medium text-slate-900">
                                                <Lock size={16} className="text-slate-500" /> Private
                                            </div>
                                            <p className="text-xs text-slate-500 mt-0.5">Only you and assignee</p>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-semibold text-slate-700">Auto-assign</p>
                                    <p className="text-xs text-slate-500">Automatically assign based on workload</p>
                                </div>
                                <button
                                    onClick={() => setAutoAssign(!autoAssign)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoAssign ? 'bg-blue-600' : 'bg-slate-200'}`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${autoAssign ? 'translate-x-6' : 'translate-x-1'}`}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Preview */}
                    <div className="bg-blue-50 rounded-xl border border-blue-100 p-6">
                        <div className="flex items-center gap-2 mb-4 text-blue-700">
                            <Eye size={18} />
                            <h2 className="font-bold text-base">Quick Preview</h2>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div className="flex justifying-between items-center">
                                <span className="text-slate-600 w-24">Status:</span>
                                <span className="font-medium bg-amber-100 text-amber-700 px-2 py-0.5 rounded text-xs ml-auto">To Do</span>
                            </div>
                            <div className="flex justifying-between items-center">
                                <span className="text-slate-600 w-24">Priority:</span>
                                <span className="font-medium text-slate-400 ml-auto">Not set</span>
                            </div>
                            <div className="flex justifying-between items-center">
                                <span className="text-slate-600 w-24">Assignee:</span>
                                <span className="font-medium text-slate-400 ml-auto">Not assigned</span>
                            </div>
                            <div className="flex justifying-between items-center">
                                <span className="text-slate-600 w-24">Due Date:</span>
                                <span className="font-medium text-slate-400 ml-auto">Not set</span>
                            </div>
                            <div className="border-t border-blue-200 my-2 pt-2"></div>
                            <div className="flex justifying-between items-center">
                                <span className="text-slate-600 w-24">Subtasks:</span>
                                <span className="font-medium text-slate-900 ml-auto">2</span>
                            </div>
                            <div className="flex justifying-between items-center">
                                <span className="text-slate-600 w-24">Attachments:</span>
                                <span className="font-medium text-slate-900 ml-auto">1</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Simple generic settings icon since Lucas 'Settings' is sometimes reserved
const SettingsIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);

export default CreateTask;
