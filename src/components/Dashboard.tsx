import React from 'react';
import { MoreHorizontal, Calendar as CalendarIcon, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* 1. Overview Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    label="To Do"
                    value="24"
                    icon={<div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center"><MoreHorizontal /></div>}
                    trend="+12% from last week"
                    trendColor="text-green-500"
                />
                <StatsCard
                    label="In Progress"
                    value="8"
                    icon={<div className="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center"><Clock /></div>}
                    trend="-3% from last week"
                    trendColor="text-red-500"
                />
                <StatsCard
                    label="Done"
                    value="156"
                    icon={<div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center"><CheckCircle2 /></div>}
                    trend="+28% from last week"
                    trendColor="text-green-500"
                />
                <StatsCard
                    label="Due Soon"
                    value="5"
                    icon={<div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center"><AlertCircle /></div>}
                    subtext="Next 48 hours"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 2. Upcoming Deadlines */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-800 text-lg">Upcoming Deadlines</h3>
                        <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All</button>
                    </div>
                    <div className="space-y-6">
                        <DeadlineItem
                            date="15"
                            month="Jan"
                            title="Website Redesign Phase 1"
                            dueText="Due in 2 days"
                            tag="Design"
                            tagColor="text-purple-600 bg-purple-50"
                        />
                        <DeadlineItem
                            date="18"
                            month="Jan"
                            title="Q4 Report Submission"
                            dueText="Due in 5 days"
                            tag="Marketing"
                            tagColor="text-orange-600 bg-orange-50"
                        />
                        <DeadlineItem
                            date="20"
                            month="Jan"
                            title="Mobile App Beta Release"
                            dueText="Due in 7 days"
                            tag="Development"
                            tagColor="text-green-600 bg-green-50"
                        />
                    </div>
                </div>

                {/* 3. Calendar (Mockup) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-800 text-lg">Calendar</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span className="cursor-pointer hover:text-gray-900">&lt;</span>
                            <span className="font-medium text-gray-900">January 2026</span>
                            <span className="cursor-pointer hover:text-gray-900">&gt;</span>
                        </div>
                    </div>
                    {/* Simple Grid Calendar */}
                    <div className="grid grid-cols-7 text-center text-sm mb-2 text-gray-400 font-medium">
                        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                    </div>
                    <div className="grid grid-cols-7 text-center text-sm gap-y-3 font-medium text-gray-600">
                        {/* Previous month filler */}
                        <span className="text-gray-300">31</span>
                        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
                        <span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span>
                        <span className="bg-blue-600 text-white rounded-lg shadow-md shadow-blue-200">13</span>
                        <span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span>
                        <span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span>
                        <span>28</span><span>29</span><span>30</span><span>31</span>
                    </div>
                    <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between text-sm">
                        <span className="text-gray-500">Synced with:</span>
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
                        <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All Tasks</button>
                    </div>
                    <div className="space-y-2">
                        <TaskEntry
                            title="Update landing page copy"
                            tag="Design" tagColor="text-purple-600 bg-purple-50"
                            date="Jan 15"
                            avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        />
                        <TaskEntry
                            title="Review pull request #234"
                            tag="Development" tagColor="text-blue-600 bg-blue-50"
                            date="Jan 14"
                            avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        />
                        <TaskEntry
                            title="Prepare client presentation"
                            tag="Sales" tagColor="text-orange-600 bg-orange-50"
                            date="Jan 13"
                            avatar="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            checked
                        />
                        <TaskEntry
                            title="Update documentation"
                            tag="Marketing" tagColor="text-pink-600 bg-pink-50"
                            date="Jan 16"
                            avatar="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        />
                    </div>
                </div>

                {/* 6. Team Activity */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-800 text-lg">Team Activity</h3>
                        <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All</button>
                    </div>
                    <div className="space-y-6">
                        <ActivityItem
                            avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            name="Sarah Johnson"
                            action="completed UI Design Review"
                            time="2 hours ago"
                        />
                        <ActivityItem
                            avatar="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            name="Mike Chen"
                            action="commented on API Integration"
                            time="4 hours ago"
                        />
                        <ActivityItem
                            avatar="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                            name="Emma Wilson"
                            action="uploaded design-mockup-v2.fig"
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

const DeadlineItem = ({ date, month, title, dueText, tag, tagColor }: any) => (
    <div className="flex items-start gap-4">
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



const TaskEntry = ({ title, tag, tagColor, date, avatar, checked }: any) => (
    <div className="group flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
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
