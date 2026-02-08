import { useState, useEffect } from 'react';
import { Mail, MapPin, Camera, Edit2, CheckCircle, Clock, Folder, X, Loader2, User } from 'lucide-react';

interface UserProfile {
    name: string;
    title: string;
    email: string;
    location: string;
    photo?: string;
    phoneNumber: string;
    timeZone: string;
    language: string;
    department: string;
    employeeId: string;
    joinDate: string;
    manager: string;
    workHours: string;
}

interface ProfileProps {
    userProfile?: UserProfile | null;
    onUpdate?: (profile: UserProfile) => void;
}

const Profile = ({ userProfile, onUpdate }: ProfileProps) => {
    const [profile, setProfile] = useState<UserProfile | null>(userProfile || null);
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(!userProfile);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState<UserProfile>(userProfile || {
        name: '',
        title: '',
        email: '',
        location: '',
        phoneNumber: '',
        timeZone: '',
        language: '',
        department: '',
        employeeId: '',
        joinDate: '',
        manager: '',
        workHours: ''
    });

    const API_URL = 'http://localhost:5000/api/user/profile';

    useEffect(() => {
        if (!userProfile) {
            fetchProfile();
        } else {
            setProfile(userProfile);
            setFormData({
                name: userProfile.name,
                title: userProfile.title,
                email: userProfile.email,
                location: userProfile.location,
                photo: userProfile.photo,
                phoneNumber: userProfile.phoneNumber,
                timeZone: userProfile.timeZone,
                language: userProfile.language,
                department: userProfile.department,
                employeeId: userProfile.employeeId,
                joinDate: userProfile.joinDate,
                manager: userProfile.manager,
                workHours: userProfile.workHours
            });
        }
    }, [userProfile]);

    const fetchProfile = async () => {
        try {
            setIsLoading(true);
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Failed to fetch profile');
            const data = await response.json();
            setProfile(data);
            setFormData({
                name: data.name,
                title: data.title,
                email: data.email,
                location: data.location,
                photo: data.photo,
                phoneNumber: data.phoneNumber,
                timeZone: data.timeZone,
                language: data.language,
                department: data.department,
                employeeId: data.employeeId,
                joinDate: data.joinDate,
                manager: data.manager,
                workHours: data.workHours
            });
            if (onUpdate) onUpdate(data);
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSaving(true);
            const response = await fetch(API_URL, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            if (!response.ok) throw new Error('Failed to update profile');
            const updatedData = await response.json();
            setProfile(updatedData);
            if (onUpdate) onUpdate(updatedData);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Failed to update profile. Please ensure the server is running.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            </div>
        );
    }

    if (!profile) return <div>Failed to load profile.</div>;

    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
                    <p className="text-gray-500">Manage your account settings and preferences</p>
                </div>
            </div>

            {/* Profile Banner Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 relative">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                </div>
                <div className="px-8 pb-8">
                    <div className="relative flex flex-col md:flex-row justify-between items-center md:items-end -mt-20 mb-6 gap-6">
                        <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
                            <div className="relative group">
                                <div className="w-40 h-40 rounded-full border-8 border-white bg-gray-50 overflow-hidden shadow-2xl flex items-center justify-center">
                                    {profile.photo && !profile.photo.includes('unsplash') ? (
                                        <img
                                            src={profile.photo}
                                            alt="Profile"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                            <User size={80} className="text-gray-400 group-hover:scale-110 transition-transform duration-500" />
                                        </div>
                                    )}
                                </div>
                                <button className="absolute bottom-4 right-2 p-2.5 bg-white rounded-full shadow-xl border border-gray-200 text-blue-600 hover:text-blue-700 hover:scale-110 transition-all">
                                    <Camera size={20} />
                                </button>
                            </div>
                            <div className="mb-2 md:pb-8">
                                <h2 className="text-4xl font-extrabold text-white tracking-tight drop-shadow-lg">{profile.name}</h2>
                                <p className="text-indigo-100 font-semibold text-xl mb-4">{profile.title}</p>
                                <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-sm">
                                    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-gray-900 shadow-sm font-medium">
                                        <Mail size={16} className="text-gray-500" />
                                        <span>{profile.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-gray-900 shadow-sm font-medium">
                                        <MapPin size={16} className="text-gray-500" />
                                        <span>{profile.location}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="mb-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
                        >
                            <Edit2 size={18} />
                            Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={<CheckCircle size={24} />} label="Completed Tasks" value="247" trend="+12%" color="blue" />
                <StatCard icon={<Clock size={24} />} label="In Progress" value="18" trend="8 Active" color="purple" />
                <StatCard icon={<Folder size={24} />} label="Total Projects" value="12" trend="5 Active" color="emerald" />
            </div>

            {/* Information Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center gap-1.5 px-3 py-1 rounded-lg hover:bg-indigo-50 transition-colors"
                        >
                            <Edit2 size={14} />
                            Edit
                        </button>
                    </div>

                    <div className="space-y-4">
                        <InfoRow label="Full Name" value={profile.name} />
                        <InfoRow label="Email Address" value={profile.email} />
                        <InfoRow label="Phone Number" value={profile.phoneNumber} />
                        <InfoRow label="Location" value={profile.location} />
                        <InfoRow label="Time Zone" value={profile.timeZone} />
                        <InfoRow label="Language" value={profile.language} />
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-gray-900">Work Information</h3>
                        <button className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm flex items-center gap-1.5 px-3 py-1 rounded-lg hover:bg-indigo-50 transition-colors">
                            <Edit2 size={14} />
                            Edit
                        </button>
                    </div>

                    <div className="space-y-4">
                        <InfoRow label="Job Title" value={profile.title} />
                        <InfoRow label="Department" value={profile.department} />
                        <InfoRow label="Employee ID" value={profile.employeeId} />
                        <InfoRow label="Join Date" value={profile.joinDate} />
                        <InfoRow label="Manager" value={profile.manager} />
                        <InfoRow label="Work Hours" value={profile.workHours} />
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300">
                        <form onSubmit={handleUpdateProfile} className="flex flex-col max-h-[85vh]">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/50 flex-shrink-0">
                                <h3 className="text-xl font-bold text-gray-900">Edit Profile</h3>
                                <button type="button" onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Job Title</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.location}
                                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.phoneNumber}
                                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Department</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Employee ID</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.employeeId}
                                        onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Time Zone</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.timeZone}
                                        onChange={(e) => setFormData({ ...formData, timeZone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Language</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.language}
                                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Manager</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.manager}
                                        onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Work Hours</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                        value={formData.workHours}
                                        onChange={(e) => setFormData({ ...formData, workHours: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="p-6 border-t border-gray-100 bg-gray-50/50 flex gap-3 flex-shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                                >
                                    {isSaving ? <Loader2 size={18} className="animate-spin" /> : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const StatCard = ({ icon, label, value, trend, color }: { icon: React.ReactNode, label: string, value: string, trend: string, color: 'blue' | 'purple' | 'emerald' }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600',
        purple: 'bg-purple-50 text-purple-600',
        emerald: 'bg-emerald-50 text-emerald-600'
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${colors[color]}`}>
                    {icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${color === 'emerald' ? 'bg-blue-50 text-blue-600' : (trend.includes('+') ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600')}`}>
                    {trend}
                </span>
            </div>
            <p className="text-gray-500 font-medium text-sm">{label}</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{value}</h3>
        </div>
    );
};

const InfoRow = ({ label, value }: { label: string, value: string }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 px-2 rounded-lg transition-colors group">
        <span className="text-gray-500 font-medium text-sm">{label}</span>
        <span className="text-gray-900 font-semibold group-hover:text-indigo-600 transition-colors">{value}</span>
    </div>
);

export default Profile;
