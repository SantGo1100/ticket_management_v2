import React from 'react';
import { AgentSidebar } from '../../components/Sidebars';

const MetricCard = ({ label, value, trend, sub, icon, color }: { label: string, value: string, trend: string, sub: string, icon: string, color: string }) => (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between h-full">
        <div className="flex justify-between items-start mb-4">
            <div className={`p-2.5 rounded-lg ${color} bg-opacity-10 dark:bg-opacity-20`}>
                <span className={`material-symbols-outlined ${color} text-[24px]`}>{icon}</span>
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                {trend}
            </span>
        </div>
        <div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-1">{value}</h3>
            <p className="text-sm font-medium text-slate-500">{label}</p>
            <p className="text-[11px] text-slate-400 mt-2">{sub}</p>
        </div>
    </div>
);

const BarChart = () => (
    <div className="flex items-end gap-3 h-48 px-2">
        {[40, 65, 45, 80, 55, 30, 70].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end group">
                <div 
                    className="w-full bg-primary/20 dark:bg-primary/10 rounded-t-sm group-hover:bg-primary/40 transition-colors relative" 
                    style={{height: `${h}%`}}
                >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded transition-opacity">
                        {h}
                    </div>
                </div>
            </div>
        ))}
    </div>
);

const AgentAnalytics: React.FC = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-sans">
            <AgentSidebar />
            <main className="flex-1 flex flex-col h-screen overflow-y-auto">
                {/* Header */}
                <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Performance Insights</h1>
                        <p className="text-xs text-slate-500">Weekly report • Oct 24 - Oct 30</p>
                    </div>
                    <button className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg">
                        <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                        This Week
                        <span className="material-symbols-outlined text-[18px]">expand_more</span>
                    </button>
                </header>

                <div className="p-8 max-w-[1600px] mx-auto w-full space-y-8">
                    
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                        <MetricCard 
                            label="Tickets Solved" 
                            value="42" 
                            trend="+12%" 
                            sub="vs. 38 last week"
                            icon="check_circle" 
                            color="text-green-500" 
                        />
                        <MetricCard 
                            label="Avg Response Time" 
                            value="14m" 
                            trend="-5%" 
                            sub="Top 5% of team"
                            icon="timer" 
                            color="text-blue-500" 
                        />
                        <MetricCard 
                            label="Customer Satisfaction" 
                            value="4.9" 
                            trend="+0.1" 
                            sub="Based on 12 ratings"
                            icon="sentiment_satisfied" 
                            color="text-orange-500" 
                        />
                         <MetricCard 
                            label="SLA Compliance" 
                            value="98%" 
                            trend="-1%" 
                            sub="1 breach this week"
                            icon="verified_user" 
                            color="text-purple-500" 
                        />
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        {/* Weekly Activity Chart */}
                        <div className="xl:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="font-bold text-slate-900 dark:text-white">Ticket Volume</h3>
                                <div className="flex gap-2 text-xs">
                                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary/20"></span>Solved</span>
                                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-slate-700"></span>Assigned</span>
                                </div>
                            </div>
                            <BarChart />
                            <div className="flex justify-between mt-4 text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
                                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                            </div>
                        </div>

                        {/* Scalability: Omnichannel Breakdown */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-6">Channel Distribution</h3>
                            <div className="space-y-6">
                                {[
                                    { label: 'Email', value: '45%', count: '189', color: 'bg-blue-500' },
                                    { label: 'Live Chat', value: '30%', count: '126', color: 'bg-green-500' },
                                    { label: 'WhatsApp', value: '15%', count: '63', color: 'bg-green-600' },
                                    { label: 'Phone', value: '10%', count: '42', color: 'bg-purple-500' }
                                ].map((channel) => (
                                    <div key={channel.label}>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="font-medium text-slate-700 dark:text-slate-300">{channel.label}</span>
                                            <span className="text-slate-500">{channel.count}</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div className={`h-full rounded-full ${channel.color}`} style={{ width: channel.value }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    <span className="font-bold text-slate-900 dark:text-white">Insight:</span> WhatsApp volume increased by <span className="text-green-600 font-bold">15%</span> this week. Consider enabling auto-responses for this channel.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Scalability: AI Coach */}
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-8 text-white shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-32 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="relative z-10 flex items-start gap-6">
                            <div className="p-4 bg-white/20 backdrop-blur-sm rounded-xl">
                                <span className="material-symbols-outlined text-[32px]">psychology</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">AI Performance Coach</h3>
                                <p className="text-indigo-100 mb-6 max-w-2xl leading-relaxed">
                                    Great job on maintaining a high CSAT score! Based on your recent activity, you could improve your resolution time on <span className="font-bold text-white">Billing</span> tickets by using the new "Invoice Explanation" macro.
                                </p>
                                <button className="bg-white text-indigo-600 px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-indigo-50 transition-colors shadow-sm">
                                    View Recommended Macros
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default AgentAnalytics;