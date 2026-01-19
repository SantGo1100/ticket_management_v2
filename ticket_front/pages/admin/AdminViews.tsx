import React from 'react';
import { Link } from 'react-router-dom';
import { AdminSidebar } from '../../components/Sidebars';

// --- Analytics View ---

const SmoothLineChart = () => (
    <div className="relative h-64 w-full">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between text-xs text-slate-400">
            <div className="border-b border-dashed border-slate-200 dark:border-slate-700 h-0 w-full"></div>
            <div className="border-b border-dashed border-slate-200 dark:border-slate-700 h-0 w-full"></div>
            <div className="border-b border-dashed border-slate-200 dark:border-slate-700 h-0 w-full"></div>
            <div className="border-b border-dashed border-slate-200 dark:border-slate-700 h-0 w-full"></div>
            <div className="border-b border-dashed border-slate-200 dark:border-slate-700 h-0 w-full"></div>
        </div>
        
        {/* SVG Chart */}
        <svg className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
            <defs>
                <linearGradient id="gradientVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
            </defs>
            {/* Capacity Line (Dashed) */}
            <path 
                d="M0,80 C200,80 400,90 600,85 C800,80 1000,60 1200,65" 
                fill="none" 
                stroke="#94a3b8" 
                strokeWidth="2" 
                strokeDasharray="6 6"
                vectorEffect="non-scaling-stroke"
            />
            
            {/* Volume Line (Blue) */}
            <path 
                d="M0,150 C200,120 400,50 600,80 C800,110 1000,130 1200,20" 
                fill="url(#gradientVolume)" 
                stroke="#3b82f6" 
                strokeWidth="3" 
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
            
            {/* Data Points */}
            <circle cx="50%" cy="38%" r="5" className="fill-white stroke-blue-500 stroke-2" />
            <circle cx="85%" cy="18%" r="5" className="fill-white stroke-blue-500 stroke-2" />
        </svg>

        {/* X Axis Labels */}
        <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between text-xs text-slate-400 font-medium px-4">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
        </div>
    </div>
);

export const AdminAnalytics: React.FC = () => {
    const kpiData = [
        {label: 'Total Volume', value: '1,248', sub: 'Tickets this period', trend: '12%', isPositive: true, icon: 'inbox'},
        {label: 'First Response Time', value: '14m', sub: 'Avg per ticket', trend: '5%', isPositive: true, icon: 'schedule'}, // decreased time is good (green)
        {label: 'Resolution Time', value: '4h 30m', sub: 'Avg to close', trend: '2%', isPositive: false, icon: 'check_circle'}, // increased time is bad (red)
        {label: 'CSAT Score', value: '4.8', sub: '/ 5.0', trend: null, isPositive: true, icon: 'sentiment_satisfied'}
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-[#F6F7F9] dark:bg-background-dark font-sans">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto p-8">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Strategic Performance Analytics</h2>
                        <p className="text-slate-500 mt-1">Real-time overview of support operations and team efficiency.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                            <span className="material-symbols-outlined text-[18px]">group</span>
                            Team: All
                            <span className="material-symbols-outlined text-[18px]">expand_more</span>
                        </button>
                        <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-colors shadow-sm">
                            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                            Timeframe: Last 7 Days
                            <span className="material-symbols-outlined text-[18px]">expand_more</span>
                        </button>
                        <button className="flex items-center justify-center size-10 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors shadow-sm active:scale-95">
                            <span className="material-symbols-outlined text-[20px]">download</span>
                        </button>
                    </div>
                </header>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                    {kpiData.map((kpi, i) => (
                        <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-sm font-medium text-slate-500">{kpi.label}</span>
                                <span className="material-symbols-outlined text-slate-400 text-[20px]">{kpi.icon}</span>
                            </div>
                            <div className="flex items-end gap-3">
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{kpi.value}</h3>
                                {kpi.label === 'CSAT Score' && (
                                    <span className="text-sm text-slate-400 font-medium mb-1.5">{kpi.sub}</span>
                                )}
                            </div>
                            <div className="mt-4 flex items-center justify-between h-6">
                                <p className="text-xs text-slate-400 font-medium">{kpi.sub}</p>
                                {kpi.trend ? (
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${kpi.isPositive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                        <span className="material-symbols-outlined text-[10px] stroke-2">{kpi.isPositive ? 'trending_up' : 'trending_down'}</span> {kpi.trend}
                                    </span>
                                ) : kpi.label === 'CSAT Score' ? (
                                    <div className="h-1.5 w-24 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary w-[96%] rounded-full"></div>
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Chart Section */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 mb-8 shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-10 gap-4">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ticket Volume vs. Team Capacity</h3>
                            <p className="text-sm text-slate-500 mt-1">Analyzing workload against available resources.</p>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50"></span>
                                <span className="font-medium text-slate-600 dark:text-slate-300">Volume</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                                <span className="font-medium text-slate-600 dark:text-slate-300">Capacity</span>
                            </div>
                        </div>
                    </div>
                    <div className="pl-2 pr-2 pb-4">
                        <SmoothLineChart />
                    </div>
                </div>

                {/* Bottom Section: Drivers & Alerts */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Ticket Drivers */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Ticket Drivers by Category</h3>
                        </div>
                        <div className="space-y-7">
                            {[
                                { label: 'Billing & Subscription', count: 450, pct: '36%', color: 'bg-blue-600' },
                                { label: 'Technical Issue', count: 320, pct: '25%', color: 'bg-sky-400' },
                                { label: 'Feature Request', count: 150, pct: '12%', color: 'bg-indigo-400' },
                                { label: 'Account Access', count: 98, pct: '8%', color: 'bg-slate-400' }
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-sm mb-2.5">
                                        <span className="font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
                                        <div className="flex gap-1.5 font-medium">
                                            <span className="text-slate-900 dark:text-white">{item.count}</span>
                                            <span className="text-slate-400">({item.pct})</span>
                                        </div>
                                    </div>
                                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${item.color}`} style={{ width: item.pct }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <button className="text-sm font-bold text-primary flex items-center gap-1 hover:underline group">
                                View full breakdown <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>

                    {/* Live Alerts */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 shadow-sm flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Live Alerts</h3>
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                            </span>
                        </div>
                        <div className="space-y-0 divide-y divide-slate-100 dark:divide-slate-800">
                            <div className="py-5 first:pt-0">
                                <div className="flex gap-4">
                                    <div className="mt-0.5 p-2 bg-red-50 dark:bg-red-900/20 rounded-lg shrink-0">
                                        <span className="material-symbols-outlined text-red-500 text-[20px] block">warning</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">SLA Breach Risk</p>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">Ticket #4829 (Enterprise) is approaching resolution deadline.</p>
                                        <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wide">2 mins ago</p>
                                    </div>
                                </div>
                            </div>
                            <div className="py-5">
                                <div className="flex gap-4">
                                    <div className="mt-0.5 p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg shrink-0">
                                        <span className="material-symbols-outlined text-amber-500 text-[20px] block">bolt</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">Spike in 'Login' Tags</p>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">Unusual volume detected in the last hour. Potential outage?</p>
                                        <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wide">15 mins ago</p>
                                    </div>
                                </div>
                            </div>
                            <div className="py-5 last:pb-0">
                                <div className="flex gap-4">
                                    <div className="mt-0.5 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg shrink-0">
                                        <span className="material-symbols-outlined text-green-500 text-[20px] block">check_circle</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">System Update Complete</p>
                                        <p className="text-xs text-slate-500 mt-1 leading-relaxed">Maintenance window closed successfully.</p>
                                        <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wide">1 hour ago</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// --- Automation View ---
export const AdminAutomation: React.FC = () => (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark">
        <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between px-6 shrink-0 z-10">
            <div className="flex items-center gap-3">
                <Link to="/admin/analytics" className="material-symbols-outlined text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">arrow_back</Link>
                <h2 className="font-bold text-slate-900 dark:text-white">Workflow Builder: Billing Escalation</h2>
            </div>
            <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">Save Rule</button>
        </header>
        <div className="flex-1 flex overflow-hidden">
            <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-6">
                <div>
                    <h3 className="text-[10px] font-bold uppercase text-slate-400 mb-3 tracking-wider">Triggers</h3>
                    <div className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center gap-2 text-sm cursor-grab hover:border-primary transition-colors text-slate-700 dark:text-slate-300">
                        <span className="material-symbols-outlined text-amber-500">bolt</span> Ticket Created
                    </div>
                </div>
                <div>
                    <h3 className="text-[10px] font-bold uppercase text-slate-400 mb-3 tracking-wider">Actions</h3>
                    <div className="p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center gap-2 text-sm cursor-grab hover:border-primary transition-colors text-slate-700 dark:text-slate-300">
                        <span className="material-symbols-outlined text-blue-500">mail</span> Send Email
                    </div>
                </div>
            </aside>
            <main className="flex-1 bg-slate-50 dark:bg-[#0b111a] dot-pattern relative overflow-y-auto">
                <div className="absolute inset-0 flex flex-col items-center pt-20 gap-10 min-h-[600px]">
                    <div className="w-72 p-4 bg-white dark:bg-slate-800 border-l-4 border-amber-500 rounded shadow-sm hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Trigger</p>
                            <span className="material-symbols-outlined text-slate-300 text-[16px]">more_horiz</span>
                        </div>
                        <p className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                             <span className="material-symbols-outlined text-amber-500">bolt</span> New Ticket Created
                        </p>
                    </div>
                    <div className="h-10 w-px bg-slate-300 dark:bg-slate-700"></div>
                    <div className="w-72 p-4 bg-white dark:bg-slate-800 border-l-4 border-purple-500 rounded shadow-sm hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Logic</p>
                             <span className="material-symbols-outlined text-slate-300 text-[16px]">more_horiz</span>
                        </div>
                        <p className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-purple-500">filter_alt</span> Check Category: Billing
                        </p>
                    </div>
                    <div className="h-10 w-px bg-slate-300 dark:bg-slate-700"></div>
                    <div className="w-72 p-4 bg-white dark:bg-slate-800 border-l-4 border-primary rounded shadow-lg ring-2 ring-primary/20">
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Action</p>
                            <span className="material-symbols-outlined text-slate-300 text-[16px]">more_horiz</span>
                        </div>
                        <p className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">person_add</span> Assign to Finance Team
                        </p>
                    </div>
                </div>
            </main>
            <aside className="w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                <h3 className="font-bold mb-4 text-slate-900 dark:text-white">Action Settings</h3>
                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Assign To Team</label>
                        <select className="w-full mt-1 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none">
                            <option>Finance Team</option>
                            <option>Support Tier 1</option>
                            <option>Engineering</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Priority Override</label>
                        <select className="w-full mt-1 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none">
                            <option>No Change</option>
                            <option>Set to High</option>
                            <option>Set to Urgent</option>
                        </select>
                    </div>
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
                        <button className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded-lg font-bold transition-colors shadow-lg shadow-primary/20">Done</button>
                    </div>
                </div>
            </aside>
        </div>
    </div>
);

// --- Users View ---
export const AdminUsers: React.FC = () => (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Team & Roles</h2>
                    <p className="text-slate-500">Manage your team members and permissions.</p>
                </div>
                <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-bold transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">add</span> Invite User
                </button>
            </header>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs font-bold uppercase text-slate-500">
                        <tr>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">User</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">Role</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">Status</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800">Team</th>
                            <th className="p-4 border-b border-slate-200 dark:border-slate-800"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {[
                            {name: 'Sarah Jenkins', email: 's.jenkins@ticket.com', role: 'Lead', status: 'Active', team: 'Enterprise'},
                            {name: 'Michael Chen', email: 'm.chen@ticket.com', role: 'Admin', status: 'Active', team: 'Engineering'},
                            {name: 'Jessica Alverez', email: 'j.alverez@ticket.com', role: 'Agent', status: 'Away', team: 'General'},
                            {name: 'David Smith', email: 'd.smith@ticket.com', role: 'Agent', status: 'Active', team: 'General'}
                        ].map(u => (
                            <tr key={u.email} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="size-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 text-xs">
                                            {u.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-slate-900 dark:text-white">{u.name}</p>
                                            <p className="text-xs text-slate-500">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4"><span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-[10px] font-bold uppercase">{u.role}</span></td>
                                <td className="p-4"><span className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><span className={`size-2 rounded-full ${u.status === 'Active' ? 'bg-green-500' : 'bg-amber-400'}`}></span>{u.status}</span></td>
                                <td className="p-4 text-sm text-slate-500">{u.team}</td>
                                <td className="p-4 text-right"><button className="material-symbols-outlined text-slate-300 hover:text-slate-600 dark:hover:text-white transition-colors">more_vert</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </main>
    </div>
);

// --- SLA View ---
export const AdminSla: React.FC = () => (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark">
        <AdminSidebar />
        <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-end pb-6 border-b border-slate-200 dark:border-slate-800 mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">SLA Policy Settings</h2>
                    <p className="text-slate-500">Define response and resolution time targets by priority.</p>
                </div>
                <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-bold transition-colors shadow-lg shadow-primary/20">Save Changes</button>
            </header>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden mb-10 shadow-sm">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500">
                        <tr>
                            <th className="p-6">Priority Level</th>
                            <th className="p-6">First Response</th>
                            <th className="p-6">Resolution</th>
                            <th className="p-6">Coverage</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {[
                            {p: 'Urgent', r: '0:30', s: '4:00', c: '24/7'},
                            {p: 'High', r: '2:00', s: '12:00', c: 'Business'},
                            {p: 'Medium', r: '8:00', s: '48:00', c: 'Business'},
                            {p: 'Low', r: '24:00', s: '72:00', c: 'Business'}
                        ].map(sla => (
                            <tr key={sla.p} className="group">
                                <td className="p-6 font-bold text-slate-900 dark:text-white">{sla.p}</td>
                                <td className="p-6"><input type="text" className="border border-slate-300 dark:border-slate-700 rounded p-1.5 w-24 text-center text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" defaultValue={sla.r} /></td>
                                <td className="p-6"><input type="text" className="border border-slate-300 dark:border-slate-700 rounded p-1.5 w-24 text-center text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary outline-none" defaultValue={sla.s} /></td>
                                <td className="p-6 text-sm text-slate-500">{sla.c}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
                <h3 className="font-bold mb-6 text-slate-900 dark:text-white">Warning Thresholds</h3>
                <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full flex overflow-hidden mb-4">
                    <div className="bg-green-500 w-3/4 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                    <div className="bg-amber-400 w-1/4 shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-sm text-slate-500">Trigger warning alert when time reaches:</p>
                    <span className="font-bold text-xl px-4 py-1 border border-slate-200 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white">75%</span>
                </div>
            </div>
        </main>
    </div>
);